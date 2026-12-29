-- Allow the exact relationship options used in the frontend form.
ALTER TABLE senior_family_relationships
  MODIFY relationship_type ENUM(
    'SON','DAUGHTER','HUSBAND','WIFE','DAUGHTER_IN_LAW','SON_IN_LAW',
    'BROTHER','SISTER','SPOUSE','OTHER'
  ) NOT NULL;
