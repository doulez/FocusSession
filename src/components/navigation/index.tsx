import { NavigationButton } from "../navigationButton";

export const Navigation = () => {
  return (
    <nav className="flex items-center max-w-112.5 h-9 bg-[#ECECF0] rounded-2xl mx-auto p-0.75 gap-0.75">
      <NavigationButton path={"/"}>
        <i className="fa-solid fa-list-check text-[#0A0A0A]"></i>
      </NavigationButton>
      <NavigationButton path={"/session"}>
        <i className="fa-solid fa-brain text-[#0A0A0A]"></i>
      </NavigationButton>
      <NavigationButton path={"/statistics"}>
        <i className="fa-solid fa-chart-column text-[#0A0A0A]"></i>
      </NavigationButton>
      <NavigationButton path={"/settings"}>
        <i className="fa-solid fa-gear text-[#0A0A0A]"></i>
      </NavigationButton>
    </nav>
  );
};
