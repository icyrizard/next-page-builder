// import { SheetContent, SheetTrigger } from "@/components/admin-ui/sheet";
import { RxHamburgerMenu } from "react-icons/rx";

const menuItems = [
  {
    label: "Home",
    href: "/",
  },
  {
    label: "My Offer",
    href: "/my-offer",
  },
];

export const NavbarBlock = {
  fields: {
    // height: {
    //   ...layoutFields.height,
    //   defaultValue: "min-h-screen",
    // },
  },
  render: (props: any) => {
    const { puck } = props;

    return (
      <nav className="absolute w-full z-[10] pt-4 top-0">
        <div className="container mx-auto flex justify-between align-center items-center px-6 py-2">
          <a
            href="#"
            className="font-safira text-2xl md:text-4xl text-white-1 text-shadow-lg"
          >
            F{"\'"}leau
          </a>

          <div className="hidden md:flex gap-8">
            {menuItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-white-1 hover:text-secondary transition-colors font-button font-medium text-lg text-shadow-md"
              >
                {item.label}
              </a>
            ))}
          </div>

          {/*<DialogRoot size="full">*/}
          {/*  <SheetTrigger asChild className="md:hidden">*/}
          {/*    /!*<IconButton variant="ghost">*!/*/}
          {/*    /!*  <RxHamburgerMenu className="h-6 w-6 text-white-1 hover:text-black-1" />*!/*/}
          {/*    /!*</IconButton>*!/*/}
          {/*  </SheetTrigger>*/}
          {/*  <SheetContent className="h-full">*/}
          {/*    <div className="flex flex-col h-full gap-12 justify-center items-center">*/}
          {/*      {menuItems.map((item) => (*/}
          {/*        <a*/}
          {/*          key={item.label}*/}
          {/*          href={item.href}*/}
          {/*          className="text-4xl text-brown hover:text-secondary transition-colors"*/}
          {/*        >*/}
          {/*          {item.label}*/}
          {/*        </a>*/}
          {/*      ))}*/}
          {/*    </div>*/}
          {/*  </SheetContent>*/}
          {/*</DialogRoot>*/}
        </div>
        <div className="min-h-[2rem] w-full">
          {puck.renderDropZone({ zone: "header" })}
        </div>
      </nav>
    );
  },
};
