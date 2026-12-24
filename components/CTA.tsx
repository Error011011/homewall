import Link from "next/link";
import type { contactLink } from "@/data/content";
import { contactLinks } from "@/data/content";
import Form from "./Form";

const CTA = () => {
  return (
    <section id="discuss" className="section">
      <div className="container">

        <div className="grid grid-rows-* grid-cols-1 xl:grid-rows-1 xl:grid-cols-2 place-items-center xl:place-items-baseline gap-xl">
            <div className="flex flex-col items-center xl:items-start gap-md text-center xl:text-start">
              <p className="font-mono text-muted-foreground uppercase">Заявка</p>
              <h2 className="h2 uppercase">Расскажите про ваш проект</h2>
              <p className="text-muted-foreground">Достаточно фото и примерных размеров. В течение двух дней мы свяжемся с вами.</p>
              <ul className="flex flex-col gap-md">
                {contactLinks.map((link: contactLink) => (
                  <li key={link.href}>
                    <Link href={link.href}>{link.name}</Link>
                  </li>
                ))}
              </ul>
            </div>

              <Form/>
            
        </div>

      </div>
    </section>
  );
};

export default CTA;
