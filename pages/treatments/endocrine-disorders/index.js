import Banner from "@/components/Banner"
import ConditionsGrid from "@/components/Conditionsgrid"
import BookAppointmentCTA from "@/components/user/bookappointmentcta"
// import EndoHeroBanner from "@/components/user/treatment/endocrine/endoherobanner"
import UserLayout from "@/components/user/UserLayout"
import { endocrineConditions, heroBannerData } from "@/data/endocrinedata"

const Endocrine = () => {
    return(
        <UserLayout>
            {/* <EndoHeroBanner/> */}
            <Banner data={heroBannerData} />
            <ConditionsGrid conditions={endocrineConditions}/>
            <BookAppointmentCTA/>
        </UserLayout>
    )
}

export default Endocrine