import Link from '../link'
import Tour from '../tour'
import {image} from '../data'
export const metadata={title:'تور ۳۶۰ درجه | فینسا دیزاین'}
export default function TourPage(){return <><section className="banner wrap"><img src={image('living-3')} alt="گالری مفهومی فینسا"/><div><Link href="/">خانه</Link><p className="eyebrow">فضای مفهومی</p><h1>تور ۳۶۰ درجه</h1></div></section><section className="wrap"><Tour/></section></>}
