import { useState } from "react";
import type { Item } from "../App";

interface TabsComponentProps {
  data: Item[];
}

export const TabsComponent: React.FC<TabsComponentProps> = ({ data }) => {
  const [activeTab, setActiveTab] = useState(0);
  const activeContent = data[activeTab];

  if (data.length === 0) {
    return "No data for tabs section found";
  }

  return (
    <div className="tabs-container">
      {/* TAB LIST */}
      <div className="tabs-header" role="tablist" aria-label="Authors">
        {data.map((item, idx) => (
          <button
            key={item.id}
            id={`tab-${idx}`}
            role="tab"
            aria-selected={idx === activeTab}
            aria-controls={`tabpanel-${idx}`}
            className="tabs-header-item"
            onClick={() => setActiveTab(idx)}
            style={{
              backgroundColor:
                idx === activeTab ? "var(--primary)" : "var(--card)",
              color:
                idx === activeTab
                  ? "var(--primary-foreground)"
                  : "var(--foreground)",
            }}
          >
            {item.author}
          </button>
        ))}
      </div>

      {/* TAB PANEL */}
      {activeContent && (
        <div
          className="tabs-content"
          role="tabpanel"
          id={`tabpanel-${activeTab}`}
          aria-labelledby={`tab-${activeTab}`}
        >
          <div className="tabs-content-left">
            <h2>{activeContent.author}</h2>
            <p>
              Lorem ipsum, dolor sit amet consectetur adipisicing elit. Nihil
              sapiente non architecto modi, excepturi possimus temporibus dolor
              rerum dolorum ipsum facilis ducimus adipisci unde sint blanditiis
              nulla ratione quos? Ad, exercitationem. Quas iusto perferendis
              consectetur ut cupiditate dolorem quae repudiandae, similique
              eaque ullam sunt magni sequi, ducimus magnam, nulla nemo animi qui
              eos fugiat temporibus? Dolorum odio consequatur, maxime
              reprehenderit labore quibusdam qui neque aspernatur accusantium
              adipisci minus id. Officia beatae velit, consectetur aliquam sunt
              esse delectus tempore quod laudantium culpa odio provident. Dicta
              dolore doloremque suscipit laborum voluptatibus perferendis?
              Quaerat quo esse optio quod repellat sapiente consectetur, dolorem
              veritatis?
            </p>
          </div>
          <div className="tabs-content-right">
            <img
              src={activeContent.download_url}
              alt={`Image by ${activeContent.author}`}
            />
          </div>
        </div>
      )}
    </div>
  );
};
