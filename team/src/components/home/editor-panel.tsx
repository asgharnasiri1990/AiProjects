import Image from "next/image";
import { initials, members } from "@/content/team";

const styles = {
  wrap: "arta-wrap",
  editor: "arta-editor",
  bar: "arta-bar",
  dots: "arta-dots",
  tabs: "arta-tabs",
  tab: "arta-tab",
  tabActive: "arta-tabActive",
  deployed: "arta-deployed",
  body: "arta-body",
  tree: "arta-tree",
  folder: "arta-folder",
  file: "arta-file",
  fileActive: "arta-fileActive",
  code: "arta-code",
  ln: "arta-ln",
  no: "arta-no",
  src: "arta-src",
  kw: "arta-kw",
  str: "arta-str",
  typ: "arta-typ",
  fn: "arta-fn",
  com: "arta-com",
  punc: "arta-punc",
  status: "arta-status",
  ok: "arta-ok",
  statusRight: "arta-statusRight",
  badge: "arta-badge",
  avs: "arta-avs",
};

export function EditorPanel() {
  return (
    <div className={styles.wrap} aria-hidden="true">
      <div className={styles.badge}>
        <span className={styles.avs}>
          {members.map((member) => (
            <span key={member.slug}>
              {member.photo ? (
                <Image
                  src={member.photo}
                  alt=""
                  width={40}
                  height={40}
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                initials(member)
              )}
            </span>
          ))}
        </span>
        <span>
          <b>07</b> members / Ardabil
        </span>
      </div>

      <div className={styles.editor}>
        <div className={styles.bar}>
          <span className={styles.dots}>
            <i />
            <i />
            <i />
          </span>
          <span className={styles.tabs}>
            <span className={`${styles.tab} ${styles.tabActive}`}>team.ts</span>
            <span className={styles.tab}>page.tsx</span>
            <span className={styles.tab}>README.md</span>
          </span>
          <span className={styles.deployed}>
            <i /> deployed 2m ago
          </span>
        </div>

        <div className={styles.body}>
          <aside className={styles.tree}>
            <span className={styles.folder}>app/</span>
            <span className={styles.file}>page.tsx</span>
            <span className={styles.file}>layout.tsx</span>
            <span className={styles.folder}>content/</span>
            <span className={`${styles.file} ${styles.fileActive}`}>team.ts</span>
            <span className={styles.folder}>public/</span>
            <span className={styles.file}>images/</span>
            <span className={styles.file}>og.png</span>
          </aside>

          <div className={styles.code}>
            <div className={styles.ln}>
              <span className={styles.no}>1</span>
              <span className={styles.src}>
                <span className={styles.kw}>export const</span> team ={" "}
                <span className={styles.punc}>{"{"}</span>
              </span>
            </div>
            <div className={styles.ln}>
              <span className={styles.no}>2</span>
              <span className={styles.src}>
                {"  "}name<span className={styles.punc}>:</span>{" "}
                <span className={styles.str}>&quot;ARTA CODE&quot;</span>
                <span className={styles.punc}>,</span>
              </span>
            </div>
            <div className={styles.ln}>
              <span className={styles.no}>3</span>
              <span className={styles.src}>
                {"  "}location<span className={styles.punc}>:</span>{" "}
                <span className={styles.str}>&quot;Ardabil&quot;</span>
                <span className={styles.punc}>,</span>
              </span>
            </div>
            <div className={styles.ln}>
              <span className={styles.no}>4</span>
              <span className={styles.src}>
                {"  "}members<span className={styles.punc}>:</span>{" "}
                <span className={styles.str}>7</span>
                <span className={styles.punc}>,</span>
              </span>
            </div>
            <div className={styles.ln}>
              <span className={styles.no}>5</span>
              <span className={styles.src}>
                {"  "}services<span className={styles.punc}>:</span>{" "}
                <span className={styles.punc}>[</span>
                <span className={styles.str}>&quot;web&quot;</span>
                <span className={styles.punc}>,</span>{" "}
                <span className={styles.str}>&quot;stores&quot;</span>
                <span className={styles.punc}>,</span>
              </span>
            </div>
            <div className={styles.ln}>
              <span className={styles.no}>6</span>
              <span className={styles.src}>
                {"    "}
                <span className={styles.str}>&quot;menus&quot;</span>
                <span className={styles.punc}>,</span>{" "}
                <span className={styles.str}>&quot;bots&quot;</span>
                <span className={styles.punc}>],</span>
              </span>
            </div>
            <div className={styles.ln}>
              <span className={styles.no}>7</span>
              <span className={styles.src}>
                {"  "}status<span className={styles.punc}>:</span>{" "}
                <span className={styles.str}>&quot;shipping&quot;</span>
                <span className={styles.punc}>,</span>
              </span>
            </div>
            <div className={styles.ln}>
              <span className={styles.no}>8</span>
              <span className={styles.src}>
                <span className={styles.punc}>{"} satisfies"}</span>{" "}
                <span className={styles.typ}>Team</span>
                <span className={styles.punc}>;</span>
              </span>
            </div>
            <div className={styles.ln}>
              <span className={styles.no}>9</span>
              <span className={styles.src}> </span>
            </div>
            <div className={styles.ln}>
              <span className={styles.no}>10</span>
              <span className={styles.src}>
                <span className={styles.com}>
                  {"// one team, seven crafts"}
                </span>
              </span>
            </div>
            <div className={styles.ln}>
              <span className={styles.no}>11</span>
              <span className={styles.src}>
                <span className={styles.kw}>export const</span>{" "}
                <span className={styles.fn}>members</span> ={" "}
                <span className={styles.punc}>[</span>
              </span>
            </div>
            <div className={styles.ln}>
              <span className={styles.no}>12</span>
              <span className={styles.src}>
                {"  "}
                <span className={styles.str}>&quot;Amirreza&quot;</span>
                <span className={styles.punc}>,</span>{" "}
                <span className={styles.str}>&quot;Hadi&quot;</span>
                <span className={styles.punc}>,</span>{" "}
                <span className={styles.str}>&quot;Asghar&quot;</span>
                <span className={styles.punc}>,</span>
              </span>
            </div>
            <div className={styles.ln}>
              <span className={styles.no}>13</span>
              <span className={styles.src}>
                {"  "}
                <span className={styles.str}>&quot;Mahdieh&quot;</span>
                <span className={styles.punc}>,</span>{" "}
                <span className={styles.str}>&quot;Amin&quot;</span>
                <span className={styles.punc}>,</span>{" "}
                <span className={styles.str}>&quot;Nima&quot;</span>
                <span className={styles.punc}>,</span>
              </span>
            </div>
            <div className={styles.ln}>
              <span className={styles.no}>14</span>
              <span className={styles.src}>
                {"  "}
                <span className={styles.str}>&quot;Behnaz&quot;</span>
                <span className={styles.punc}>,</span>
              </span>
            </div>
            <div className={styles.ln}>
              <span className={styles.no}>15</span>
              <span className={styles.src}>
                <span className={styles.punc}>];</span>
              </span>
            </div>
          </div>
        </div>

        <div className={styles.status}>
          <span>main*</span>
          <span className={styles.ok}>✓ all systems operational</span>
          <span className={styles.statusRight}>
            <span>TypeScript</span>
            <span>UTF-8</span>
          </span>
        </div>
      </div>

    </div>
  );
}
