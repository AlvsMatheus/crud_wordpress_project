# Headless CRUD

Headless CRUD is a local registration management app with a Next.js interface, a restricted WordPress backend, and persistent MySQL storage. It is a portfolio project designed for local development and is **not production-ready**.

## Project background

The project started as a technical recruitment challenge. It was subsequently modernized to move WordPress authentication off the browser, protect registration data, and give the management interface a consistent, responsive design.

## Features

- Create, list, edit, and delete registrations.
- Use a responsive management interface with a shared registration form and its dedicated create layout.
- Validate data with React Hook Form and Zod in the browser and with Zod in Next.js before writes.
- Manage private WordPress posts and ACF custom fields through a dedicated registration API.
- Develop locally with Docker Compose and a named MySQL volume.

## Technology stack

| Layer | Technology |
| --- | --- |
| Frontend | Next.js 16 App Router, React 19, TypeScript |
| UI and forms | Tailwind CSS v4, shadcn/ui, Geist Sans, Lucide, React Hook Form, Zod |
| Backend | WordPress REST API, PHP must-use plugin, Advanced Custom Fields (ACF) |
| Storage and local runtime | MySQL 5.7, Docker Compose |

## System architecture

```mermaid
flowchart LR
    Browser["Browser<br/>Login and registration UI"]
    Next["Next.js<br/>Route Handlers and server-only WordPress client"]
    WP["WordPress REST API<br/>Registration MU plugin"]
    DB[("MySQL<br/>Private posts and ACF metadata")]

    Browser -->|"Same-origin /api/session and /api/registrations"| Next
    Next -->|"Application Password over Docker networking"| WP
    WP -->|"WordPress data APIs"| DB
```

The browser calls Next.js on the same origin. Next.js handles the management session, validates registration payloads, and calls the fixed WordPress registration routes at the internal address http://wordpress/. The MU plugin verifies the designated integration account and stores records as private WordPress posts with ACF metadata.

## Security and data protection

- A one-hour signed session cookie is HttpOnly, SameSite=Strict, and scoped to /api. It uses Secure when APP_ORIGIN is HTTPS. Registration operations check the session server-side, and mutations check the request origin.
- WordPress credentials are injected at runtime and used in a server-only module. The MU plugin requires the configured low-privilege account's Application Password and restricts that credential to the registration API.
- The application returns an allowlist of registration fields, disables caching on registration API responses, and masks CPF on the dashboard. Registration records have no password field.
- Both web ports bind to loopback. MySQL communicates over the Docker network without a published host port.
- The seed contains one synthetic private registration and a locked WordPress administrator row. It contains no usable administrator password or stored Application Password.

## Getting started

Install Git and Docker with the Compose v2 plugin. For host-side tooling, use Node.js 20.9 or newer and npm. The first setup needs network access for container images, npm packages, Next.js font assets, and the ACF download.

```sh
git clone "<repository-url>" headless-crud
cd headless-crud
```

Copy the environment template on your platform:

```sh
cp .env.example .env.compose
```

```powershell
Copy-Item .env.example .env.compose
```

Fill in the private file using the table below. Start with WP_APP_PASSWORD set to its non-empty placeholder until WordPress issues a real value. Then start MySQL and WordPress:

```sh
docker compose --env-file .env.compose config --quiet
docker compose --env-file .env.compose up -d db wordpress
```

MySQL imports [db/init.sql](db/init.sql) when its data directory is empty. It keeps existing data on subsequent starts. The example SQL contains the field group and its five ACF field definitions. An existing pre-modernization volume should be backed up and reviewed before applying [the targeted migration](db/secure-registrations.sql). Reuse the existing MySQL credentials with an existing volume. [MySQL image initialization](https://hub.docker.com/_/mysql/)

## Environment variables

Set these in the ignored .env.compose file:

| Variable | Value |
| --- | --- |
| `MYSQL_ROOT_PASSWORD` | `<mysql-root-password>` |
| `MYSQL_PASSWORD` | `<wordpress-database-password>` |
| `WORDPRESS_SALT_SECRET` | `<independent-random-secret-at-least-32-characters>` |
| `WP_USERNAME` | `<dedicated-wordpress-subscriber-login>` |
| `WP_APP_PASSWORD` | `<wordpress-application-password>` |
| `APP_ORIGIN` | `http://127.0.0.1:3000` for the default local setup |
| `MANAGEMENT_PASSWORD` | `<random-management-password-at-least-24-characters>` |
| `SESSION_SECRET` | `<independent-random-secret-at-least-32-characters>` |

Generate independent random values for the database passwords, management password and signing secrets. With Node.js installed, use your terminal privately to generate each value:

```sh
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
```

Compose sets WP_API_URL to http://wordpress/ for Next.js, passes WP_USERNAME to WordPress as WP_INTEGRATION_USERNAME, and maps MYSQL_PASSWORD to WORDPRESS_DB_PASSWORD. Keep real values in local configuration and retain single quotes around values that contain spaces. The .env.example file contains placeholders only.

## Local authentication and WordPress integration

For a fresh database, set a local password for the locked workspace-admin account. Skip this step when using an existing database and administrator. After WordPress starts, open a shell inside its container:

```sh
docker compose --env-file .env.compose exec wordpress sh
```

Run the following inside that shell. Enter a new password at the prompt. WordPress hashes it using its native password API.

```sh
printf 'New local WordPress administrator password: '
trap 'stty echo' EXIT
stty -echo
IFS= read -r admin_password
stty echo
printf '\n'
printf '%s' "$admin_password" | php -r '
require "/var/www/html/wp-load.php";
$user = get_user_by("login", "workspace-admin");
$password = stream_get_contents(STDIN);
if (!$user || $user->user_pass !== "!" || strlen($password) < 20) {
    fwrite(STDERR, "Expected a locked seed administrator and a password of at least 20 characters.\n");
    exit(1);
}
wp_set_password($password, $user->ID);
echo "Local administrator password configured.\n";
'
unset admin_password
exit
```

1. Sign in to WordPress at http://localhost:8000/wp-admin.
2. Download the free **Advanced Custom Fields** ZIP from the vendor and install it under **Plugins → Add New Plugin → Upload Plugin**. Activate it. If WordPress cannot write to the mounted plugin directory, extract the ZIP locally into wp-content/plugins/advanced-custom-fields and activate it from the Plugins page. The plugin is deliberately excluded from Git. Confirm that the seeded registration field group appears under ACF. [ACF installation](https://www.advancedcustomfields.com/resources/installation/)
3. Create a dedicated **Subscriber** with the username from WP_USERNAME and a separate native WordPress password. Under **Users → All Users → Edit**, issue a named Application Password for that Subscriber. Save it in WP_APP_PASSWORD in .env.compose. The repository's local WordPress configuration allows Application Passwords over local HTTP. [WordPress Application Passwords](https://developer.wordpress.org/advanced-administration/security/application-passwords/)
4. Build and start the frontend, then sign in at http://127.0.0.1:3000/login with MANAGEMENT_PASSWORD. Use the exact APP_ORIGIN hostname so the origin check and session cookie work as intended.

```sh
docker compose --env-file .env.compose build frontend
docker compose --env-file .env.compose up -d --no-build
```

## Docker commands

```sh
docker compose --env-file .env.compose config --quiet
docker compose --env-file .env.compose ps
docker compose --env-file .env.compose logs --tail 50 frontend wordpress
docker compose --env-file .env.compose up -d --no-deps --no-build frontend
docker compose --env-file .env.compose stop
```

Use the frontend-only command after updating its runtime secrets. If WP_USERNAME changes, recreate WordPress as well so its integration account setting matches. Stopping the stack preserves the db_data volume.

## Project structure

| Path | Purpose |
| --- | --- |
| app/ | Home, login, dashboard, registration pages, and layouts |
| app/api/ | Session and registration Route Handlers |
| components/ | Workspace UI, registration forms, and shadcn/ui primitives |
| services/UserService.ts and types/User.ts | Browser-side API calls, validation schemas, and types |
| lib/ | Session signing, request validation, and server-only WordPress integration |
| wp-content/mu-plugins/ | WordPress registration API and access restrictions |
| db/ | Synthetic initialization dump and existing-volume migration |
| Dockerfile and docker-compose.yml | Frontend image and local development stack |

## Current limitations

- The stack is designed for loopback HTTP and uses one shared management credential. Login throttling is process-local. A copied session cookie can remain valid until it expires or the signing credentials change.
- The list shows up to ten records and has no pagination or search. Profile image URLs may load from the hosts specified by the user.
- WordPress administrators and database operators retain access to stored records. ACF installation and the integration account setup are manual.
- MySQL 5.7 is a legacy dependency. WordPress uses the latest tag, so upstream image changes can affect fresh installations.
- Use synthetic data for portfolio demonstrations. Keep database exports and logs outside the repository.

## Author

Matheus Alves
