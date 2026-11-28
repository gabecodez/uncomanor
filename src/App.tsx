import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { APITester } from "./APITester";
import "./index.css";

import logo from "./logo.svg";
import reactLogo from "./react.svg";

export function App() {
  return (
    <div className="container mx-auto p-8 text-center relative z-10">
      <div className="flex justify-center items-center gap-8 mb-8">
        <img
          src={logo}
          alt="Uncomanor Logo"
          className="h-36 p-6 transition-all duration-300 scale-120"
        />
      </div>
      <Card>
        <CardHeader className="gap-4">
          <CardTitle className="text-3xl font-bold">The Uncomanor</CardTitle>
          <CardDescription>
            Thanks for all the years of your support of free-thinking, independent journalism. April 2020 - October 2022
          </CardDescription>
        </CardHeader>
        <CardContent>
          The Uncomanor was a technology and politics-focused website offering news, analysis, and opinion by Gabe Sullivan (github: @gabecodez) in Lancaster, PA.
        </CardContent>
      </Card>
    </div>
  );
}

export default App;
