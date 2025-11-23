import { useEffect, useState } from "react";
import { ContentService } from "../../../shared/services/content-service/ContentService";
import { FooterContent } from "../interface/footer.interface";
import { ContentKey } from "../../../entities/ContentKey";
import "./styles.css";

const contentService = new ContentService();

function Footer() {
  const [footer, setFooter] = useState<FooterContent>({
    footer: "",
  });

  useEffect(() => {
    const data = contentService.getContent<FooterContent>(
      ContentKey.OTHER_CONTENTS
    );
    if (data) setFooter(data);
  }, []);

  return (
    <>
      <div className="footer">
        <p>{footer.footer}</p>
      </div>
    </>
  );
}

export default Footer;
