import Script from "next/script";

import BookAppointmentCTA from "@/components/user/bookappointmentcta";
import HeroBanner from "@/components/user/home/herobanner";
import MeetDoctor from "@/components/user/home/meetdoctor";
import SpecializedTreatments from "@/components/user/home/specializedtreatments";
import WhyClinic from "@/components/user/home/whyclinic";
import WhyHomeopathy from "@/components/user/home/whyhomeopathy";
import UserLayout from "@/components/user/UserLayout";

export default function HomePage() {
  return (
    <UserLayout>
      <div className="px-4 py-6">
        <HeroBanner />
        <WhyHomeopathy />
        <MeetDoctor />
        <SpecializedTreatments />
        <WhyClinic />
        <BookAppointmentCTA />
      </div>

      
    </UserLayout>
  );
}