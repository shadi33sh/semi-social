import { NextResponse } from 'next/server';
import { NextRequest } from 'next/server';
import axios from 'axios';

export async function middleware(request: NextRequest) {}
//     const url = request.nextUrl.clone();
//     const token = request.cookies.get('text'); // Fetch token from cookies
  
//     let user = null 
//     try{
  
//          user = await axios.post('http://192.168.43.172:8000/api/auth/me', {}, {
//             headers:{
//                 'Authorization': `Bearer ${token.value}`,
//             },
//         })
//         NextResponse.next().headers.set('X-Debug-User', user.data.name);
//     } catch (e) {
//       console.log(e)
//     }
    
//     console.error(user);
    
//     // if(user){
      
//     //   if(url.pathname == '/posts') return NextResponse.redirect(new URL( '/',request.url))
//     //   if(url.pathname == '/posts') return NextResponse.redirect(new URL( '/',request.url))

//     // }else{

//     //   if(url.pathname == '/Login') return NextResponse.redirect(new URL( '/',request.url))
//     //   if(url.pathname == '/Register') return NextResponse.redirect(new URL( '/',request.url))

//     // }

//     return NextResponse.next(); 
// } 
