import BookAppointmentCTA from "@/components/user/bookappointmentcta"
import ServicesBanner from "@/components/user/service/servicebanner"
import SpecializedCare from "@/components/user/service/specializedcare"
import Testimonials from "@/components/user/service/testimonials"
import UserLayout from "@/components/user/UserLayout"

const Services = () => {
    return(
        <UserLayout>
            <ServicesBanner/>
            <SpecializedCare/>
            <Testimonials/>
            <BookAppointmentCTA/>
        </UserLayout>
    )
}

export default Services