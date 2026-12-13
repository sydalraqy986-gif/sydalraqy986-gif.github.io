import Header from "../components/Header";
import ProductCard from "../components/ProductCard";
import SignIn from "../components/SignIn";
import SubscriptionCard from "../components/SubscriptionCard";
import SubscriptionSection from "../components/SubscriptionSection";

import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { IRRA_TOKEN_CANONICAL, usePayments } from "../hooks/usePayments";
import { useSubscriptions } from "../hooks/useSubscriptions";
import { sendTestNotification } from "../utils/notifications";

const Shop = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const request = location.state as {
    openPlans?: boolean;
    serviceId?: string | null;
  } | null;
  const openPlans = request?.openPlans === true;
  const openPlansOn = request?.serviceId ?? null;

  const {
    user,
    isAuthenticated,
    isLoading: isAuthLoading,
    signIn,
    signOut,
    requireAuth,
  } = useAuth();

  const { orderProduct, isLoading } = usePayments({
    isAuthenticated,
    onRequireAuth: requireAuth,
  });

  useEffect(() => {
    if (openPlans) {
      navigate("/club", {
        replace: true,
        state: openPlansOn ? { openPlansOn } : undefined,
      });
    }
  }, [openPlans, openPlansOn, navigate]);

  return (
    <>
      <Header
        user={user}
        onSignIn={signIn}
        onSignOut={signOut}
        onSendTestNotification={() => sendTestNotification()}
        isLoading={isAuthLoading}
      />

      <ProductCard
        name="Apple Pie"
        description="You know what this is."
        price={0.1}
        pictureURL="https://upload.wikimedia.org/wikipedia/commons/thumb/4/4b/Apple_pie.jpg/640px-Apple_pie.jpg"
        onClickBuyWithPi={() => orderProduct("Order Apple Pie")}
        onClickBuyWithIrra={() =>
          orderProduct("Order Apple Pie")
        }
        disabled={isLoading}
      />

      <ProductCard
        name="Classic Trench Coat"
        description="Timeless tailored trench coat crafted for everyday layering."
        price={1.5}
        pictureURL="https://upload.wikimedia.org/wikipedia/commons/thumb/5/50/Trench_coat.jpg/640px-Trench_coat.jpg"
        onClickBuyWithPi={() => orderProduct("Order Classic Trench Coat")}
        onClickBuyWithIrra={() =>
          orderProduct("Order Classic Trench Coat")
        }
        disabled={isLoading}
      />
    </>
  );
};

export default Shop;
