import { Button } from "@/components/ui/Button"
import Link from "next/link"


const NotFound = () => {
  return (
    <section className="section">
        <div className="container">
            <div className="flex flex-col justify-center items-center gap-md text-center">
            <p className="uppercase">Страница не найдена</p>
            <Button type="button" variant="primary" className=""><Link href={'/'}>Вернуться на главную</Link></Button>
            </div>
        </div>
    </section>
  )
}

export default NotFound