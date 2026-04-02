import BookAppointmentCTA from "@/components/user/bookappointmentcta";
import TreatmentBanner from "@/components/user/treatment/herobanner";
import TreatmentsList from "@/components/user/treatment/treatmentlist";
import WhyChooseCTA from "@/components/user/treatment/whychoosecta";
import UserLayout from "@/components/user/UserLayout";

const Treatment = () => {
    return (
        <UserLayout>
            <TreatmentBanner/>
            <TreatmentsList/>
            <WhyChooseCTA/>
            <BookAppointmentCTA/>
        </UserLayout>
    )
}

export default Treatment;