import type { FC, ReactNode } from "react";

interface Props {
  children: ReactNode;
}

// Wrapper (Layout) component: Uygulama içinde farklı componentleri sarmalayarak ortak stil ve layout yapısını sağlar.
// children prop’u sayesinde içine verilen tüm componentleri aynı layout içinde render eder.
// Bu sayede padding, max-width gibi ortak UI düzenleri tekrar yazılmadan merkezi olarak yönetilir.

const Container: FC<Props> = ({ children }) => {
  return (
    <div className="padding-x max-width">
      <div className="home-error-container my-40">{children}</div>
    </div>
  );
};

export default Container;