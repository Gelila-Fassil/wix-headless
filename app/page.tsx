import { createClient,media, OAuthStrategy  } from "@wix/sdk";
import { items } from "@wix/data";
import Image from "next/image";


const wixClient = createClient({
  modules: { items },
  auth: OAuthStrategy({
    clientId: process.env.NEXT_PUBLIC_WIX_CLIENT_ID as string,
  }),
});

export default async function Home() {
  
  // Define helper function inside or outside the component
  
  const result = await wixClient.items.query('farmtotablerecipes').find();
  const itemsList = result.items;
  // console.log('Full First Item Data:', itemsList?.[0]); // Keep this for debugging

  return (
    <div>
      <h1>Hello World</h1>

      {itemsList?.map((post: any, index: number) => {
        // ✅ FIX 1: Use block body => { ... return ... } for logic
      
        
        return (
          // Use a single container for all related item data
          <div key={index}> 
            {/* Title */}
            <p>{post.title}</p> 

            {/* Image: Only render if a valid URL exists */}
           
              <Image 
                src={media.getScaledToFillImageUrl(post.ingriedents,600,800,{})} // ✅ FIX 2: Use the converted imageUrl
                alt={post.title} 
                width={100} 
                height={100} 
                // Consider adding unoptimized={true} if images still don't load
                // unoptimized={true} 
              />
           
            
            {/* Instructions (Combined into the single map loop) */}
            <p>{post.preparationInstructions}</p> 
          </div>
        );
      })}
    </div>
  );
}






























