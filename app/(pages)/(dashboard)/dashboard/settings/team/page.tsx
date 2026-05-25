import { PageHeader } from "@/components/dashboard/page-header";
import { teamColumns, teamMembers } from "@/components/dashboard/tables/team-columns";
import { DataTable } from "@/components/data-table/data-table";
import { Button } from "@/components/ui/button";
import { getDashboardMetadata } from "@/lib/seo/pages";

export const metadata = getDashboardMetadata("settings-team");

export default function SettingsTeamPage() {
  return (
    <>
      <PageHeader
        title="Team"
        description="Invite teammates and manage roles."
        actions={<Button>Invite member</Button>}
      />
      <DataTable
        columns={teamColumns}
        data={teamMembers}
        searchKey="name"
        searchPlaceholder="Search team…"
      />
    </>
  );
}
