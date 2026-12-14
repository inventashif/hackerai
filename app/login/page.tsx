import { AccessLayout } from "../components/AccessLayout";

// This public route never accepts credentials or identifies the private entry.
export default function RestrictedWorkspace() {
  return <AccessLayout />;
}
