

import Banner from "@/components/Banner";
import ConditionsGrid from "@/components/Conditionsgrid";
import BookAppointmentCTA from "@/components/user/bookappointmentcta";
import UserLayout from "@/components/user/UserLayout";
import { heroBannerData, homeopathicConditions } from "@/data/Homeopathicdata";


const HomeoTreatment = () =>{
    return(
        <UserLayout>
            <Banner data={heroBannerData} />
            <ConditionsGrid conditions={homeopathicConditions}/>
            <BookAppointmentCTA/>
        </UserLayout>
    )
}

export default HomeoTreatment;