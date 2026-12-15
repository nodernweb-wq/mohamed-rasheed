import SitePage from "@/components/SitePage";

// الصفحة بتتحدّث لوحدها كل 5 دقايق، وفوراً لما تحفظ من لوحة التحكم
export const revalidate = 300;

export default function Page() {
  return <SitePage lang="ar" />;
}
