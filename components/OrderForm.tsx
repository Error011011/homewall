'use client'

import { useForm, type SubmitHandler } from "react-hook-form"
import { Button } from "./ui/Button";
import { IMaskInput } from "react-imask";


type OrderFormValues = {
  name: string;
  phone: string;
  email: string;
  message: string;
};



const OrderForm = () => {
  const {register, handleSubmit, formState: {errors}} = useForm<OrderFormValues>({defaultValues: {name: "",phone: "", email: "", message: ""}});
  
  const onSubmit: SubmitHandler<OrderFormValues> = (data) => console.log(data)

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="p-xl flex flex-col items-center lg:items-start gap-xl lg:gap-lg w-full max-w-[720px] border border-border">
      <div className="flex flex-col gap-xs w-full">
        <label className="label" htmlFor="name">Имя</label>
        <input className="input" {...register("name")} id="name" placeholder="Имя" required />
      </div>
      <div className="flex flex-col gap-xs w-full">
        <label className="label" htmlFor="phone">Телефон</label>
         <IMaskInput
          id='phone'
          mask="+7 (000) 000-00-00"
          placeholder="+7 (___) ___-__-__"
          unmask={false}
          inputRef={register("phone").ref}
          className="input" 
          required

        />
      </div>
      <div className="flex flex-col gap-xs w-full">
        <label className="label" htmlFor="email">Email</label>
        <input className="input" {...register("email", {pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Неверный формат email",},})} id="email" placeholder="you@example.com" />
      </div>
      <div className="flex flex-col gap-xs w-full">
        <label className="label" htmlFor="message">Про объект</label>
        <textarea className="input" {...register("message")} id="message" placeholder="Площадь, высота потолка, сроки" />
      </div>
      <p></p>
      
      <Button type="submit" variant="primary" loading={false} className="w-full">Отправить заявку</Button>
    </form>
  );
};

export default OrderForm;
