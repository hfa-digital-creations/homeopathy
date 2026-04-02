

import Banner from "@/components/Banner";
import ConditionsGrid from "@/components/Conditionsgrid";
import BookAppointmentCTA from "@/components/user/bookappointmentcta";
import UserLayout from "@/components/user/UserLayout";
import { heroBannerData,rejuvenationTherapies } from "@/data/Therapiesdata";


const Therapist = () =>{
    return(
        <UserLayout>
            <Banner data={heroBannerData} />
            <ConditionsGrid conditions={rejuvenationTherapies}/>
            <BookAppointmentCTA/>
        </UserLayout>
    )
}

export default Therapist;