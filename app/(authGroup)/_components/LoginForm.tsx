
"use client";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { loginAction } from "../_actions/authActions";

import { useActionState, useEffect } from "react";
import { toast } from "sonner";

const LoginForm = () => {

   const [state, action, pending]=useActionState(loginAction,null);
  
   useEffect(() => {
  if (!state) return;

  if (state.success) {
    toast.success(state.message || "Login successful");
  } else {
    toast.error(state.message || "Login failed");
  }
}, [state]);
  return (
    <form action={action} className="space-y-4">
      <Card className="space-y-4 p-5">
        <Input
          name="email"
          type="email"
          placeholder="Enter Your Email"
          required
        />

        <Input
          name="password"
          type="password"
          placeholder="Enter Your Password"
          required
        />

        <Button type="submit">{pending? "Logging in ...": "Login"}</Button>

        {
          state?.message && (
            <p>{state.message}</p>
          )
        }
      </Card>
    </form>
  );
};

export default LoginForm;
