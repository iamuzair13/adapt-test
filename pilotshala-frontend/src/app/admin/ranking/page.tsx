"use client";
import { Card, CardContent } from "@/components/ui/card";
import { AdminHeading } from "@/components/admin/admin-heading";
import { RankingProvider, RankingList } from "@/components/admin/ranking";

export default function UsersPage() {
  return (
    <div className="flex flex-col gap-6">
      <AdminHeading title="Rankings" />

      <Card>
        <CardContent className="flex flex-col gap-4">
          <RankingProvider>
            <RankingList />
          </RankingProvider>
        </CardContent>
      </Card>
    </div>
  );
}
