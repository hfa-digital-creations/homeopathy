

import Banner from "@/components/Banner";
import ConditionsGrid from "@/components/Conditionsgrid";
import BookAppointmentCTA from "@/components/user/bookappointmentcta";
import UserLayout from "@/components/user/UserLayout";
import { heroBannerData,preventiveConditions } from "@/data/Preventivedata";


const Immunnity = () =>{
    return(
        <UserLayout>
            <Banner data={heroBannerData} />
            <ConditionsGrid conditions={preventiveConditions}/>
            <BookAppointmentCTA/>
        </UserLayout>
    )
}

export default Immunnity;