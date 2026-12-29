-- Hide an account from Staff.
ALTER TABLE "terminals" ADD COLUMN "hidden" BOOLEAN NOT NULL DEFAULT false;
