import { ScrollVelocityContainer, ScrollVelocityRow } from "@/components/ui/scroll-based-velocity";

const VelocityText = () =>{
    return(
        <div className="h-[40vh] py-12">

        <ScrollVelocityContainer className="text-4xl font-bold text-white">
            <ScrollVelocityRow direction={1} baseVelocity={20}>
                Brand name
            </ScrollVelocityRow>
            <ScrollVelocityRow direction={-1} baseVelocity={20}>
                Brand name
            </ScrollVelocityRow>

        </ScrollVelocityContainer>
        </div>

    )
}
export default VelocityText;