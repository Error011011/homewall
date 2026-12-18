import Form from "@/components/Form";
import Link from "next/link";
import { contactLinks } from "@/components/Footer";
import type { contactLink } from "@/components/Footer";

type AttachmentType = {
  id: string
  text: string
}

export const attachments: AttachmentType[] = [
  { id: "photo", text: "Фотографию стены или участка" },
  { id: "dimensions", text: "Высоту потолка и ширину стены" },
  { id: "age", text: "Возраст детей" },
  { id: "deadline", text: "Желаемые сроки" },
];

const Contacts = () => {
  return (
    <>
    <section className="section">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 lg:place-items-center">
        
              <div className="mb-xl lg:mb-0 flex flex-col items-center xl:items-start gap-md lg:gap-xl text-center xl:text-start">
                  <p className="font-mono text-muted-foreground uppercase">Контакты</p>
                  <h2 className="h2 uppercase">Расскажите про объект</h2>
                  <p className="text-muted-foreground">Достаточно фото и примерных размеров. В течение двух дней мы свяжемся с вами.</p>
                  <ul className="flex flex-col gap-md">
                    {contactLinks.map((link: contactLink) => (
                      <li key={link.href}>
                        <Link href={link.href}>{link.name}</Link>
                      </li>
                    ))}
                  </ul>


                  <div className="p-lg w-[90%] bg-secondary border border-border ">
                      <p className="mb-md font-mono text-muted-foreground uppercase">Что прислать</p>
                    <ul className="pl-md list-[square]">
                      {attachments.map((item) => (
                        <li key={item.id} className="marker:text-accent">
                          {item.text}
                        </li>
                      ))}
                    </ul>
                  </div>
              </div>

              
            <div className="flex items-center w-full">
              <Form/>
            </div>
    
        </div>
      </div>
    </section>
    </>
  );
};

export default Contacts;
