<?php
/**
 * Plugin Name: Registration Management API
 */
defined('ABSPATH') || exit;

function portfolio_registration_fields() {
    return array(
        'nome' => 'field_6a1c18983093a',
        'email' => 'field_6a1c18a23093b',
        'cpf' => 'field_6a1c18b63093c',
        'data_de_nascimento' => 'field_6a1c18bf3093d',
        'imagem' => 'field_6a1c18d93093f',
    );
}

function portfolio_registration_identity() {
    return array_intersect_key(portfolio_registration_fields(), array('nome' => true, 'cpf' => true));
}

function portfolio_is_registration($id) {
    if (get_post_type($id) !== 'post') {
        return false;
    }
    foreach (portfolio_registration_identity() as $name => $key) {
        if (get_post_meta($id, "_$name", true) !== $key) {
            return false;
        }
    }
    return true;
}

add_filter('acf/rest/get_fields', function ($fields) {
    $private_keys = array_values(portfolio_registration_fields());
    $private_keys[] = 'field_6a1c18d13093e';
    return array_filter($fields, function ($field) use ($private_keys) {
        return !in_array($field['key'], $private_keys, true);
    });
});

add_filter('acf/load_fields', function ($fields) {
    if (!is_array($fields)) {
        return $fields;
    }
    return array_values(array_filter($fields, function ($field) {
        return $field['key'] !== 'field_6a1c18d13093e';
    }));
});

add_action('wp_authenticate_application_password_errors', function ($errors, $user) {
    if ($user->user_login !== getenv('WP_INTEGRATION_USERNAME')) {
        return;
    }
    $route = $GLOBALS['wp']->query_vars['rest_route'] ?? '';
    if (!defined('REST_REQUEST') || !REST_REQUEST || strpos($route, '/registrations/v1/') !== 0) {
        $errors->add('integration_scope', 'Forbidden', array('status' => 403));
    }
}, 10, 2);

add_action('application_password_did_authenticate', function ($user) {
    $GLOBALS['portfolio_registration_user'] = $user->user_login === getenv('WP_INTEGRATION_USERNAME')
        && user_can($user, 'read') && !user_can($user, 'edit_posts') ? $user->ID : 0;
});

add_filter('rest_pre_dispatch', function ($result, $server, $request) {
    $route = $request->get_route();
    // Resolve lazy authentication before checking the integration scope.
    get_current_user_id();
    if (!empty($GLOBALS['portfolio_registration_user']) && strpos($route, '/registrations/v1/') !== 0) {
        return new WP_Error('integration_scope', 'Forbidden', array('status' => 403));
    }
    if (!is_user_logged_in() && preg_match('~^/wp/v2/posts/(\d+)(?:/|$)~', $route, $match)
        && portfolio_is_registration((int) $match[1])) {
        return new WP_Error('registration_missing', 'Not found', array('status' => 404));
    }
    return $result;
}, 10, 3);

// Exclude legacy published records from public queries pending the database migration.
add_action('pre_get_posts', function ($query) {
    if (is_user_logged_in() || (is_admin() && !wp_doing_ajax())) {
        return;
    }
    $exclude = array('relation' => 'OR');
    foreach (portfolio_registration_identity() as $name => $key) {
        $exclude[] = array('key' => "_$name", 'compare' => 'NOT EXISTS');
        $exclude[] = array('key' => "_$name", 'value' => $key, 'compare' => '!=');
    }
    $existing = $query->get('meta_query');
    $query->set('meta_query', $existing ? array($existing, $exclude) : array($exclude));
});

function portfolio_registration_dto($id) {
    $record = array('id' => (int) $id);
    foreach (portfolio_registration_fields() as $name => $key) {
        $record[$name] = (string) get_post_meta($id, $name, true);
    }
    $date = $record['data_de_nascimento'];
    if (preg_match('/^\d{8}$/D', $date)) {
        $record['data_de_nascimento'] = substr($date, 0, 4) . '-' . substr($date, 4, 2) . '-' . substr($date, 6);
    }
    return $record;
}

function portfolio_registration_request($request) {
    $method = $request->get_method();
    $id = (int) ($request->get_url_params()['id'] ?? 0);
    if ($id && (!portfolio_is_registration($id) || !in_array(get_post_status($id), array('publish', 'private'), true))) {
        return new WP_Error('registration_missing', 'Not found', array('status' => 404));
    }
    if ($method === 'GET' || $method === 'HEAD') {
        if ($id) {
            return portfolio_registration_dto($id);
        }
        $meta = array();
        foreach (portfolio_registration_identity() as $name => $key) {
            $meta[] = array('key' => "_$name", 'value' => $key);
        }
        $posts = get_posts(array(
            'post_type' => 'post',
            'post_status' => array('publish', 'private'),
            'meta_query' => $meta,
            'numberposts' => 10,
            'fields' => 'ids',
        ));
        return array_map('portfolio_registration_dto', $posts);
    }

    if ($method === 'DELETE') {
        return wp_delete_post($id, true)
            ? new WP_REST_Response(null, 204)
            : new WP_Error('registration_delete_failed', 'Delete failed', array('status' => 500));
    }

    $fields = portfolio_registration_fields();
    $data = $request->get_json_params();
    if (!is_array($data) || array_diff_key($data, $fields)) {
        return new WP_Error('registration_invalid', 'Invalid data', array('status' => 400));
    }
    $data += array('imagem' => '');
    foreach ($fields as $name => $key) {
        if (!isset($data[$name]) || !is_string($data[$name])) {
            return new WP_Error('registration_invalid', 'Invalid data', array('status' => 400));
        }
    }
    if (!is_email($data['email']) || !preg_match('/^\d{4}-\d{2}-\d{2}$/D', $data['data_de_nascimento'])) {
        return new WP_Error('registration_invalid', 'Invalid data', array('status' => 400));
    }

    $meta = array();
    foreach ($fields as $name => $key) {
        $meta["_$name"] = $key;
        $meta[$name] = $data[$name];
    }
    $meta['data_de_nascimento'] = str_replace('-', '', $data['data_de_nascimento']);
    $post = array(
        'post_title' => sanitize_text_field($data['nome']),
        'post_type' => 'post',
        'post_status' => 'private',
        'comment_status' => 'closed',
        'ping_status' => 'closed',
        'meta_input' => $meta,
    );
    if ($id) {
        $post['ID'] = $id;
    }
    $saved = $id ? wp_update_post(wp_slash($post), true) : wp_insert_post(wp_slash($post), true);
    if (is_wp_error($saved) || !$saved) {
        return new WP_Error('registration_save_failed', 'Save failed', array('status' => 500));
    }
    return new WP_REST_Response(null, $id ? 204 : 201);
}

add_action('rest_api_init', function () {
    $handler = array(
        'callback' => 'portfolio_registration_request',
        'permission_callback' => function () {
            return !empty($GLOBALS['portfolio_registration_user'])
                && get_current_user_id() === $GLOBALS['portfolio_registration_user'];
        },
    );
    register_rest_route('registrations/v1', '/records', $handler + array('methods' => 'GET, POST'));
    register_rest_route('registrations/v1', '/records/(?P<id>[1-9][0-9]*)', $handler + array('methods' => 'GET, PATCH, DELETE'));
});

add_filter('rest_post_dispatch', function ($response, $server, $request) {
    if (strpos($request->get_route(), '/registrations/v1/') === 0) {
        $response->header('Cache-Control', 'no-store');
    }
    return $response;
}, 10, 3);