-- Review the same identity predicate with SELECT COUNT(DISTINCT p.ID) before applying.
-- Run after backing up the database and stopping WordPress and Next.js.
START TRANSACTION;

CREATE TEMPORARY TABLE registration_migration_ids (ID BIGINT UNSIGNED PRIMARY KEY);
INSERT INTO registration_migration_ids
SELECT DISTINCT p.ID FROM wp_posts p
JOIN wp_postmeta n ON n.post_id = p.ID AND n.meta_key = '_nome'
    AND n.meta_value = 'field_6a1c18983093a'
JOIN wp_postmeta c ON c.post_id = p.ID AND c.meta_key = '_cpf'
    AND c.meta_value = 'field_6a1c18b63093c'
WHERE p.post_type = 'post';

UPDATE wp_posts p JOIN registration_migration_ids r ON r.ID = p.ID
SET p.post_status = 'private', p.comment_status = 'closed', p.ping_status = 'closed'
WHERE p.post_status = 'publish';

DELETE m FROM wp_postmeta m JOIN registration_migration_ids r ON r.ID = m.post_id
WHERE m.meta_key IN ('senha', '_senha', 'confirmar_senha', '_confirmar_senha');

DELETE m FROM wp_postmeta m
JOIN wp_posts revision ON revision.ID = m.post_id AND revision.post_type = 'revision'
JOIN registration_migration_ids r ON r.ID = revision.post_parent
WHERE m.meta_key IN ('senha', '_senha', 'confirmar_senha', '_confirmar_senha');

DELETE m FROM wp_postmeta m
JOIN wp_posts f ON f.ID = m.post_id AND f.post_type = 'acf-field'
JOIN wp_posts g ON g.ID = f.post_parent AND g.post_type = 'acf-field-group'
WHERE g.post_name = 'group_6a1c18972f773' AND f.post_name = 'field_6a1c18d13093e';

DELETE f FROM wp_posts f
JOIN wp_posts g ON g.ID = f.post_parent AND g.post_type = 'acf-field-group'
WHERE g.post_name = 'group_6a1c18972f773' AND f.post_type = 'acf-field'
    AND f.post_name = 'field_6a1c18d13093e';

UPDATE wp_posts
SET post_content = REPLACE(post_content, 's:12:"show_in_rest";i:1;', 's:12:"show_in_rest";i:0;')
WHERE post_type = 'acf-field-group' AND post_name = 'group_6a1c18972f773';

COMMIT;
