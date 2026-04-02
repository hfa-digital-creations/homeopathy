import Banner from "@/components/Banner";
import ConditionsGrid from "@/components/Conditionsgrid";
import BookAppointmentCTA from "@/components/user/bookappointmentcta";
import UserLayout from "@/components/user/UserLayout";
import { infertilityHeroBannerData, infertilityConditions } from "@/data/Infertility";


const Renal = () =>{
    return(
        <UserLayout>
            <Banner data={infertilityHeroBannerData} />
            <ConditionsGrid conditions={infertilityConditions}/>
            <BookAppointmentCTA/>
        </UserLayout>
    )
}

export default Renal;