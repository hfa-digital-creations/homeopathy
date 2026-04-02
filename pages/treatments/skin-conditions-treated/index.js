import Banner from "@/components/Banner";
import ConditionsGrid from "@/components/Conditionsgrid";
import BookAppointmentCTA from "@/components/user/bookappointmentcta";
import UserLayout from "@/components/user/UserLayout";
import { heroBannerData,skinConditions } from "@/data/Skindata";


const Skin = () =>{
    return(
        <UserLayout>
            <Banner data={heroBannerData} />
            <ConditionsGrid conditions={skinConditions}/>
            <BookAppointmentCTA/>
        </UserLayout>
    )
}

export default Skin;