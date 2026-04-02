import Banner from "@/components/Banner";
import ConditionsGrid from "@/components/Conditionsgrid";
import BookAppointmentCTA from "@/components/user/bookappointmentcta";
import UserLayout from "@/components/user/UserLayout";
import { heroBannerData, hairConditions } from "@/data/Hairdata";


const Hair = () =>{
    return(
        <UserLayout>
            <Banner data={heroBannerData} />
            <ConditionsGrid conditions={hairConditions}/>
            <BookAppointmentCTA/>
        </UserLayout>
    )
}

export default Hair;