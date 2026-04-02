

import Banner from "@/components/Banner";
import ConditionsGrid from "@/components/Conditionsgrid";
import BookAppointmentCTA from "@/components/user/bookappointmentcta";
import UserLayout from "@/components/user/UserLayout";
import { heroBannerData,diagnosticServices } from "@/data/Diagnosticdata";


const HomeoTreatment = () =>{
    return(
        <UserLayout>
            <Banner data={heroBannerData} />
            <ConditionsGrid conditions={diagnosticServices}/>
            <BookAppointmentCTA/>
        </UserLayout>
    )
}

export default HomeoTreatment;
