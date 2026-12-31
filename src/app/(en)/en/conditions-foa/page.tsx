import ConditionsFoa from "@/components/ConditionsFoa";
import { FOA } from "@/content/foa";
import { alternatesPour } from "@/lib/alternates";

export const metadata = {
  alternates: alternatesPour("/en/conditions-foa"),
  title: FOA.en.titre,
  description: FOA.en.intro,
};

export default function Page() {
  return <ConditionsFoa lang="en" />;
}
