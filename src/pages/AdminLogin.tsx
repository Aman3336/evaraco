import { useEffect, useState } from "react";
import { useNavigate } from "@/lib/router-compat";
import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import BrandLogo from "@/components/BrandLogo";
import { connectOwner } from "@/lib/owner.functions";

export async function checkOwner() {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return false;
  const { data, error } = await supabase.from("admins").select("user_id").eq("user_id", user.id).maybeSingle();
  return !error && data?.user_id === user.id;
}

export default function AdminLogin() {
  const navigate = useNavigate();
  const [signedIn, setSignedIn] = useState(false);
  const [checking, setChecking] = useState(true);
  const [error, setError] = useState("");
  useEffect(() => {
    let active = true;
    (async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!active) return;
      setSignedIn(Boolean(user));
      if (user && await checkOwner()) navigate("/admin");
      if (active) setChecking(false);
    })();
    return () => { active = false; };
  }, [navigate]);
  async function claim() {
    try { await connectOwner(); toast.success("Owner account connected"); navigate("/admin"); }
    catch (claimError) { setError(claimError instanceof Error ? claimError.message : "This account is not authorized."); }
  }
  return <main className="min-h-screen bg-background grid place-items-center px-6">
    <div className="max-w-sm w-full text-center space-y-6">
      <BrandLogo className="brand-logo--footer mx-auto" />
      <h1 className="font-display text-4xl">Evara <em>Studio</em></h1>
      <p className="text-sm text-muted-foreground">Sign in to manage your properties and website.</p>
      {!checking && (signedIn ? <Button onClick={claim} className="w-full">Connect owner account</Button> : <Button className="w-full" onClick={() => lovable.auth.signInWithOAuth("google", { redirect_uri: `${window.location.origin}/admin/login` })}>Continue with Google</Button>)}
      {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
    </div>
  </main>;
}
