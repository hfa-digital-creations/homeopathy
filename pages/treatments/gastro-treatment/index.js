import Banner from "@/components/Banner";
import ConditionsGrid from "@/components/Conditionsgrid";
import BookAppointmentCTA from "@/components/user/bookappointmentcta";
import UserLayout from "@/components/user/UserLayout";
import { heroBannerData, gastroConditions } from "@/data/gastrodata";



const Gastro = () => {
    return (
        <UserLayout>
            <Banner data={heroBannerData} />
            <ConditionsGrid conditions={gastroConditions} />
            <BookAppointmentCTA />
        </UserLayout>
    )
}

export default Gastro;