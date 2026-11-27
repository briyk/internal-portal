CREATE TABLE organization (
    id          UUID PRIMARY KEY,
    name_ar     VARCHAR(200) NOT NULL,
    name_en     VARCHAR(200) NOT NULL,
    created_at  TIMESTAMPTZ  NOT NULL DEFAULT now(),
    updated_at  TIMESTAMPTZ  NOT NULL DEFAULT now(),
    created_by  UUID,
    version     BIGINT       NOT NULL DEFAULT 0
);
