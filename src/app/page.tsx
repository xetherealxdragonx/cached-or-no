'use client';

import styles from "./page.module.css";
import {SetStateAction, useEffect, useState} from "react";

export default function Home() {
    const [resourceList, setResourceList] = useState<any[]>([]);

    const createScriptElement = (src: string) => {
        const script = document.createElement("script");
        script.src = src;
        document.head.appendChild(script);
    };

    const getResources = async () => {
        const resources = window.performance.getEntriesByType('resource');
        const cachedResources: SetStateAction<any[]> = [];
        resources.forEach(resource => {
            const name = resource.name;
            if(name.indexOf("jquery") >= 0 || name.indexOf("Cesium") >= 0) {
                // @ts-ignore
                const isCached = resource.transferSize === 0;
                cachedResources.push({
                    name: resource.name.substring(resource.name.lastIndexOf("/") + 1),
                    isCached: isCached
                })
            }
        });
        resources.sort((a, b) => a.name.localeCompare(b.name));
        setResourceList(cachedResources);
    }

    useEffect(() => {
        createScriptElement("https://ajax.googleapis.com/ajax/libs/jquery/3.7.1/jquery.min.js" + "?v=" + new Date().getTime());
    })

  return (
    <div className={styles.page}>
      <main className={styles.main}>
          <button onClick={getResources}>Get Resources</button>
          { resourceList.length > 0 && (
          <table width="100%">
              <thead>
              <tr>
                  <th className="resourceName">Resource</th>
                  <th className="cached">Cached</th>
              </tr>
              </thead>
              <tbody>
                  {resourceList.map((resource, index) => (
                    <tr key={index}>
                        <td>{resource.name}</td>
                        <td>{resource.isCached ? 'Yes' : 'No'}</td>
                    </tr>
                  ))}
              </tbody>
          </table>
        )}
      </main>
    </div>
  );
}
