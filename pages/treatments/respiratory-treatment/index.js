import Banner from "@/components/Banner";
import ConditionsGrid from "@/components/Conditionsgrid";
import BookAppointmentCTA from "@/components/user/bookappointmentcta";
import UserLayout from "@/components/user/UserLayout";
import { heroBannerData,respiratoryConditions } from "@/data/Respiratorydata";


const Respiratory = () =>{
    return(
        <UserLayout>
            <Banner data={heroBannerData} />
            <ConditionsGrid conditions={respiratoryConditions}/>
            <BookAppointmentCTA/>
        </UserLayout>
    )
}

export default Respiratory;