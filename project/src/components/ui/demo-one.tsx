1.rithika joshi B
artificial intelligence and data science
i work on extensions of python and c and data structurs , full stack and ai developer(note: create a uniquq bio with the ddetails  i provide)
2.instead of normal about projects i want new names like alternatives of that so itwill e unquie
3.projects : dynamic routing optimization system
ryze platfrom
worked on EVE eduation via entertainment
cynotech which is service website i working on recently
3. space theme with glitterrly effetcts and professional too
elegant and neatly professional
4.the code for earth rotating compoment:
demo.tsx
import Globe from "@/components/ui/globe";
export default function DemoOne() {
  return <Globe />;
}
__________________________________________________________
globe.tsx
import React from "react";
const Globe: React.FC = () => {
  return (
    <>
      <style>
        {`
          @keyframes earthRotate {
            0% { background-position: 0 0; }
            100% { background-position: 400px 0; }
          }
          @keyframes twinkling { 0%,100% { opacity:0.1; } 50% { opacity:1; } }
          @keyframes twinkling-slow { 0%,100% { opacity:0.1; } 50% { opacity:1; } }
          @keyframes twinkling-long { 0%,100% { opacity:0.1; } 50% { opacity:1; } }
          @keyframes twinkling-fast { 0%,100% { opacity:0.1; } 50% { opacity:1; } }
        `}
      </style>
      <div className="flex items-center justify-center h-screen">
        <div
          className="relative w-[250px] h-[250px] rounded-full overflow-hidden shadow-[0_0_20px_rgba(255,255,255,0.2),-5px_0_8px_#c3f4ff_inset,15px_2px_25px_#000_inset,-24px_-2px_34px_#c3f4ff99_inset,250px_0_44px_#00000066_inset,150px_0_38px_#000000aa_inset]"
          style={{
            backgroundImage: "url('https://pub-940ccf6255b54fa799a9b01050e6c227.r2.dev/globe.jpeg')",
            backgroundSize: "cover",
            backgroundPosition: "left",
            animation: "earthRotate 30s linear infinite",
          }}
        >
          {/* Stars */}
          <div
            className="absolute left-[-20px] w-1 h-1 bg-white rounded-full"
            style={{ animation: "twinkling 3s infinite" }}
          />
          <div
            className="absolute left-[-40px] top-[30px] w-1 h-1 bg-white rounded-full"
            style={{ animation: "twinkling-slow 2s infinite" }}
          />
          <div
            className="absolute left-[350px] top-[90px] w-1 h-1 bg-white rounded-full"
            style={{ animation: "twinkling-long 4s infinite" }}
          />
          <div
            className="absolute left-[200px] top-[290px] w-1 h-1 bg-white rounded-full"
            style={{ animation: "twinkling 3s infinite" }}
          />
          <div
            className="absolute left-[50px] top-[270px] w-1 h-1 bg-white rounded-full"
            style={{ animation: "twinkling-fast 1.5s infinite" }}
          />
          <div
            className="absolute left-[250px] top-[-50px] w-1 h-1 bg-white rounded-full"
            style={{ animation: "twinkling-long 4s infinite" }}
          />
          <div
            className="absolute left-[290px] top-[60px] w-1 h-1 bg-white rounded-full"
            style={{ animation: "twinkling-slow 2s infinite" }}
          />
        </div>
      </div>
    </>
  );
};
export default Globe;
___________________________________________________________
install component :  npx shadcn@latest add "https://21st.dev/r/ruixen.ui/globe?api_key=eyJhbGciOiJSUzI1NiIsImNhdCI6ImNsX0I3ZDRQRDIyMkFBQSIsImtpZCI6Imluc18ybXdGd3U1cW5FQXozZ1U2dmxnMW13ZU1PZEoiLCJ0eXAiOiJKV1QifQ.eyJhenAiOiJodHRwczovLzIxc3QuZGV2IiwiZXhwIjoxNzU2ODc5Nzc3LCJpYXQiOjE3NTY4Nzg4NzcsImlzcyI6Imh0dHBzOi8vY2xlcmsuMjFzdC5kZXYiLCJqdGkiOiI3NzM5YTUxZGY5Y2UwMjNmYjkxNyIsIm5iZiI6MTc1Njg3ODg3Miwic3ViIjoidXNlcl8yd3R0NTB4Q2xTVjQ1ZEQ5QkVGVVhQeXhNQ00ifQ.sotEUX_ByUPIVD1prUXSqBY1mCggB6D1I0AjKxa2q0FrG-yKBv_S7IOkJZ8kZZDg_QAzyYJKvEQK6DG0UnKKFKkbIEmsistBw9mZoahjRfd5cmyJGr5Ft3iX2YZpQ3zjr7XvbN3ZDrBh1znqw00_rPhQnZsxuy-t952CXWYnTKNv6QFSlCAyxQuNKU2xUhBJ3MMjpOt2p9XyGOrxyEf2tLJB_sTGuK5RtNjDCDGO1Q86PuS4fNPuKZLIPwJoZwUtesTzkN_Q4iMCz-aCNLBVW629RZBpzFXmQS5lqdh2sa68C23kZCRjAzhCkKaeNnmZgPAsgMNyLQ1yy0Kqy_pfMQ"
____________________________________________________________________
propmt forr that
You are given a task to integrate an existing React component in the codebase
The codebase should support:
- shadcn project structure  
- Tailwind CSS
- Typescript
If it doesn't, provide instructions on how to setup project via shadcn CLI, install Tailwind or Typescript.
Determine the default path for components and styles. 
If default path for components is not /components/ui, provide instructions on why it's important to create this folder
Copy-paste this component to /components/ui folder:
```tsx
globe.tsx
import React from "react";
const Globe: React.FC = () => {
  return (
    <>
      <style>
        {`
          @keyframes earthRotate {
            0% { background-position: 0 0; }
            100% { background-position: 400px 0; }
          }
          @keyframes twinkling { 0%,100% { opacity:0.1; } 50% { opacity:1; } }
          @keyframes twinkling-slow { 0%,100% { opacity:0.1; } 50% { opacity:1; } }
          @keyframes twinkling-long { 0%,100% { opacity:0.1; } 50% { opacity:1; } }
          @keyframes twinkling-fast { 0%,100% { opacity:0.1; } 50% { opacity:1; } }
        `}
      </style>
      <div className="flex items-center justify-center h-screen">
        <div
          className="relative w-[250px] h-[250px] rounded-full overflow-hidden shadow-[0_0_20px_rgba(255,255,255,0.2),-5px_0_8px_#c3f4ff_inset,15px_2px_25px_#000_inset,-24px_-2px_34px_#c3f4ff99_inset,250px_0_44px_#00000066_inset,150px_0_38px_#000000aa_inset]"
          style={{
            backgroundImage: "url('https://pub-940ccf6255b54fa799a9b01050e6c227.r2.dev/globe.jpeg')",
            backgroundSize: "cover",
            backgroundPosition: "left",
            animation: "earthRotate 30s linear infinite",
          }}
        >
          {/* Stars */}
          <div
            className="absolute left-[-20px] w-1 h-1 bg-white rounded-full"
            style={{ animation: "twinkling 3s infinite" }}
          />
          <div
            className="absolute left-[-40px] top-[30px] w-1 h-1 bg-white rounded-full"
            style={{ animation: "twinkling-slow 2s infinite" }}
          />
          <div
            className="absolute left-[350px] top-[90px] w-1 h-1 bg-white rounded-full"
            style={{ animation: "twinkling-long 4s infinite" }}
          />
          <div
            className="absolute left-[200px] top-[290px] w-1 h-1 bg-white rounded-full"
            style={{ animation: "twinkling 3s infinite" }}
          />
          <div
            className="absolute left-[50px] top-[270px] w-1 h-1 bg-white rounded-full"
            style={{ animation: "twinkling-fast 1.5s infinite" }}
          />
          <div
            className="absolute left-[250px] top-[-50px] w-1 h-1 bg-white rounded-full"
            style={{ animation: "twinkling-long 4s infinite" }}
          />
          <div
            className="absolute left-[290px] top-[60px] w-1 h-1 bg-white rounded-full"
            style={{ animation: "twinkling-slow 2s infinite" }}
          />
        </div>
      </div>
    </>
  );
};
export default Globe;
demo.tsx
import Globe from "@/components/ui/globe";
export default function DemoOne() {
  return <Globe />;
}
```
Implementation Guidelines
 1. Analyze the component structure and identify all required dependencies
 2. Review the component's argumens and state
 3. Identify any required context providers or hooks and install them
 4. Questions to Ask
 - What data/props will be passed to this component?
 - Are there any specific state management requirements?
 - Are there any required assets (images, icons, etc.)?
 - What is the expected responsive behavior?
 - What is the best place to use this component in the app?
Steps to integrate
 0. Copy paste all the code above in the correct directories
 1. Install external dependencies
 2. Fill image assets with Unsplash stock images you know exist
 3. Use lucide-react icons for svgs or logos if component requires them
___________________________________________________________________
5.email: [rithikajoshi.b@gmail.com](mailto:rithikajoshi.b@gmail.com)
social links : linked in: [www.linkedin.com/in/rithikajoshi1130](https://www.linkedin.com/in/rithikajoshi1130)
github link: [https://github.com/rithikajoshi0-0](https://github.com/rithikajoshi0-0)
insta link: [https://www.instagram.com/rithikajoshi.b/?hl=en](https://www.instagram.com/rithikajoshi.b/?hl=en)
gimme as full propmt okay and i need to add that component in right side of the front page. and the portfolie should be unique and interesting to watch and explore.