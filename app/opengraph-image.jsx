import {ImageResponse} from 'next/og';

export const alt='Studio Di Gregorio & Associati, commercialisti a Roma';
export const size={width:1200,height:630};
export const contentType='image/png';

export default function SocialCard(){
 return new ImageResponse(
  <div style={{display:'flex',flexDirection:'column',justifyContent:'space-between',width:'100%',height:'100%',padding:78,background:'#66182d',color:'#fffafa'}}>
   <div style={{display:'flex',fontSize:26,letterSpacing:4}}>ROMA  ·  DAL 1988</div>
   <div style={{display:'flex',flexDirection:'column',fontSize:96,letterSpacing:-4,lineHeight:1.04}}>
    <span>Studio Di Gregorio</span><span style={{color:'#efd6da'}}>&amp; Associati</span>
   </div>
   <div style={{display:'flex',borderTop:'1px solid #ad7683',paddingTop:24,fontSize:32}}>Commercialisti, revisori legali e consulenti del lavoro</div>
  </div>,size
 );
}
