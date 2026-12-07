-- Runs once, when the Postgres container is first created.
-- A separate database for tests, so running pytest never touches your dev data.
CREATE DATABASE portfolio_test OWNER portfolio;
