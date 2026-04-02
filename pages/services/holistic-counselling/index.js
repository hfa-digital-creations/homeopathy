

import Banner from "@/components/Banner";
import ConditionsGrid from "@/components/Conditionsgrid";
import BookAppointmentCTA from "@/components/user/bookappointmentcta";
import UserLayout from "@/components/user/UserLayout";
import { heroBannerData, counsellingServices } from "@/data/Counsellingdata";


const HomeoTreatment = () =>{
    return(
        <UserLayout>
            <Banner data={heroBannerData} />
            <ConditionsGrid conditions={counsellingServices}/>
            <BookAppointmentCTA/>
        </UserLayout>
    )
}

export default HomeoTreatment;