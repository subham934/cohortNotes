go to page.tsx and type 
```tsrfce```


at first we will create a backend , more specifically I'll create API's and then Integrate it with the frontend.

1. connection with mongodb
2. routes for the API
3. types 
4. models 
5. middlewares
6. pages for auth , profile, resume



here, we dont need express, instead we need mongodb, auth, routes, jwt, ai, profile



if we create `auth` folder inside `app`, we can create different routes like `register` and `login` by creating corresponding folders and `route.ts` files inside them. then we can define the API logic inside these `route.ts` files and Next.js will automatically handle the routing for us.


==============================================
resume-builder/src/app/auth/register/route.ts
==============================================

```ts
import { NextRequest, NextResponse } from 'next/server';

export function GET(req: NextRequest) {
  return NextResponse.json({ message: 'Hello this is from nextjs server' });
}
```


=> now, if we visit the `localhost:3000/auth/register` route in our Next.js application, it will trigger the `GET` function defined in `route.ts` and return the JSON response `{ message: 'Hello this is from nextjs server' }`.

page.ts is for frontend and it will be responsible for rendering the UI components and interacting with the backend APIs defined in the `route.ts` files.

if we create a `login` folder inside `app/auth`, we can similarly create a `route.ts` file for handling login API requests and a `page.tsx` file for the login UI.

resume-builder/src/app/auth/login/page.tsx
==============================================

```ts
import React from 'react'

type Props = {}

const page = (props: Props) => {
  return (
    <div>hello this is login page</div>
  )
}

export default page
```

this is the frontend page for the login functionality. It will render the login UI and can be used to interact with the login API defined in the corresponding `route.ts` file.

i'll delete the entire auth folder


so, I'll build resume builder using nextJS and TS. It should have a resume with CRUD operations (Create, Read, Update, Delete) functionality. this creating is done with AI. then auth and profile management will be implemented to handle user authentication and profile data.





// Interface is a kind of blueprint for an object. It defines the structure and types of properties that an object should have. In TypeScript, interfaces are used to enforce type checking and ensure that objects adhere to a specific shape.


