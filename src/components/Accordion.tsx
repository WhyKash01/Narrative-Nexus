import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import Image from "next/image";
import popular from "./../../public/fire.png";
export default function AccordionDemo() {
  return (
    <Accordion type="multiple" defaultValue={["item-1","item-2"]} >
      <AccordionItem value="item-1" className="">
        <AccordionTrigger className="bg-zinc-900 py-2 rounded-md">
          Topics
        </AccordionTrigger>
        <AccordionContent>
          
            <div className="hover:bg-zinc-800 text-center items-center flex font-semibold justify-start pl-10 gap-4 rounded-md py-2 ">
              <Image src={popular} className="w-5 h-5" alt=""></Image> Sports
            </div>
            <div className="hover:bg-zinc-800 text-center items-center flex font-semibold justify-start pl-10 gap-4 rounded-md py-2 ">
              <Image src={popular} className="w-5 h-5" alt=""></Image>{" "}
              Technology
            </div>
            <div className="hover:bg-zinc-800 text-center items-center flex font-semibold justify-start pl-10 gap-4 rounded-md py-2 ">
              <Image src={popular} className="w-5 h-5" alt=""></Image> Politics
            </div>
            <div className="hover:bg-zinc-800 text-center items-center flex font-semibold justify-start pl-10 gap-4 rounded-md py-2 ">
              <Image src={popular} className="w-5 h-5" alt=""></Image>{" "}
              Entertainment
            </div>
            <div className="hover:bg-zinc-800 text-center items-center flex font-semibold justify-start pl-10 gap-4 rounded-md py-2 ">
              <Image src={popular} className="w-5 h-5" alt=""></Image> Gaming
            </div>
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-2">
        <AccordionTrigger>Is it animated?</AccordionTrigger>
        <AccordionContent className="mx-8">
          Yes. It's animated by default, but you can disable it if you prefer.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
