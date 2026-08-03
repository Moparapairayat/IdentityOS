import { resolvePublicShareByTokenAction } from "@/features/share/actions/share-actions";
import { PublicAccessPortal } from "@/features/share/components/public-access-portal";

export default async function AccessPortalPage({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const { token } = await params;
  const initialResult = await resolvePublicShareByTokenAction(token);

  return <PublicAccessPortal initialResult={initialResult} token={token} />;
}
