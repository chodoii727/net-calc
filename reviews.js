/**
 * 【正禾資訊】標準商用核心模組：客戶好評輪播區塊 (Web Component)
 * 使用方式：
 * 1. 在想要顯示的 HTML 頁面中放入：<zh-reviews></zh-reviews>
 * 2. 在 </body> 前引入：<script src="reviews.js"></script>
 * 3. 如需更新評論或 Google 連結，直接修改下方 REVIEWS_CONFIG 即可全站同步！
 */

const REVIEWS_CONFIG = {
    companyName: "正禾資訊有限公司",
    ratingScore: "5.0",
    totalCountText: "根據 130 則評論",
    googleReviewUrl: "https://www.google.com/maps/search/?api=1&query=正禾資訊有限公司",
    reviews: [
        {
            name: "賴孟君",
            date: "2 週前",
            rating: 5,
            avatarBg: "#0f766e",
            content: "這次請正禾資訊協助規劃設備與線路，老闆的專業度真的沒話說！從前期的現場評估、方案建議到實際施工都非常仔細，遇到問題也能迅速找出原因並妥善解決，售後服務讓人很放心。真心推薦給有專業工程需求的客戶！"
        },
        {
            name: "凱 (KAI)",
            date: "5 個月前",
            rating: 5,
            avatarBg: "#2563eb",
            content: "老闆是個很有耐心的人，就算自己是老闆，對員工也是像平輩討論問題，沒有擺出老闆的架勢！令我刮目相看；專業是一定，也提供我之前的網路問題出在哪！以及注意事項；事後有問題老闆也會積極解決問題！"
        },
        {
            name: "唐啟龍",
            date: "5 個月前",
            rating: 5,
            avatarBg: "#ea580c",
            content: "第一次安裝監視器，老闆介紹很詳細！問了許多問題不會不耐煩外並且一一回答，師傅做工細心，施工品質一流，安裝監視器推薦找正禾！"
        },
        {
            name: "鄭傑元",
            date: "5 個月前",
            rating: 5,
            avatarBg: "#9333ea",
            content: "老闆服務親切，現場維修快速仔細，有疑問都會幫忙耐心解決，值得推薦!"
        },
        {
            name: "張小珍",
            date: "2 年前",
            rating: 5,
            avatarBg: "#c026d3",
            content: "〔正禾〕就是讚👍 老闆真的很專業 做事非常積極 在了解我們的需求 馬上安排師傅到場安裝 工作細節不馬乎 線都拉的很整齊 安裝角度一再確認 3位師傅各有專長 分工合作 都很有禮貌 安裝過程沒話說👍👍👍非常推薦安裝監視器找專業的團隊〔正禾〕"
        },
        {
            name: "Yunhan Hsu",
            date: "4 年前",
            rating: 5,
            avatarBg: "#4f46e5",
            content: "老闆很有耐心且又專業，師傅們做工也很細緻！線路都整理的乾乾淨淨整整齊齊！非常物超所值很值得推薦的監視器廠商👍"
        },
        {
            name: "Jim",
            date: "3 年前",
            rating: 5,
            avatarBg: "#0284c7",
            content: "團隊服務很好，老闆一次派出三位師傅，每個師傅都很專業，安裝相當迅速，真的值得推薦的用心廠商"
        },
        {
            name: "SHUN YUAN LIU",
            date: "7 個月前",
            rating: 5,
            avatarBg: "#d97706",
            content: "監視器安裝得非常仔細，死角都有顧到。現場師傅們操作和教學也很有細心，使用起來非常安心。"
        },
        {
            name: "黃昱翔",
            date: "7 個月前",
            rating: 5,
            avatarBg: "#0d9488",
            content: "老闆很好溝通，服務品質很好，裝機後教學也很有耐心，價錢也很合理，值得推薦的廠商！"
        },
        {
            name: "Chung je Yu",
            date: "2 年前",
            rating: 5,
            avatarBg: "#7e22ce",
            content: "正禾安裝監視系統，很專業。2個小時安裝5個監視器完畢，並測試、調整皆很到位。並讓客人一一確認監視角度是否合乎需求。且師傅都很和善，教導使用系統上，都很詳細。值得推薦"
        },
        {
            name: "謝鋕嶝謝鋕嶝",
            date: "7 個月前",
            rating: 5,
            avatarBg: "#15803d",
            content: "優質監視器廠商，感謝林老闆細心配合管線施工，有需求的朋友大推該廠商！"
        },
        {
            name: "王喬",
            date: "1 年前",
            rating: 5,
            avatarBg: "#be123c",
            content: "老闆很專業，會依照客人的需求給予推薦，對於客人不懂的地方都會相當有耐心的解說！從接洽時親自來場勘，中間還很貼心的先協助裝潢佈線，也不會因為工少就覺得麻煩！來安裝的師傅人都很好很細心，如果有需求的人真的可以參考～很推薦！"
        }
    ]
};

class ZhReviews extends HTMLElement {
    constructor() {
        super();
    }

    connectedCallback() {
        const googleGIcon = `
            <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
        `;

        const starsHtml = (count) => {
            return Array.from({ length: count }).map(() => `<span class="zh-rv-star">★</span>`).join("");
        };

        const cardsHtml = REVIEWS_CONFIG.reviews.map(item => {
            const initial = item.name.trim().charAt(0) || "客";
            return `
                <article class="zh-rv-card">
                    <div class="zh-rv-card-top">
                        <div class="zh-rv-user">
                            <div class="zh-rv-avatar" style="background-color: ${item.avatarBg};">${initial}</div>
                            <div class="zh-rv-meta">
                                <div class="zh-rv-name">${item.name}</div>
                                <div class="zh-rv-date">${item.date}</div>
                            </div>
                        </div>
                        <div class="zh-rv-g">${googleGIcon}</div>
                    </div>
                    <div class="zh-rv-stars">${starsHtml(item.rating)}</div>
                    <p class="zh-rv-text">${item.content}</p>
                </article>
            `;
        }).join("");

        this.innerHTML = `
            <style>
                .zh-rv-section {
                    max-width: 1200px;
                    margin: 0 auto;
                    padding: 20px 20px 36px;
                    box-sizing: border-box;
                    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Microsoft JhengHei", sans-serif;
                }
                .zh-rv-header {
                    text-align: center;
                    margin-bottom: 16px;
                }
                .zh-rv-title {
                    font-size: 26px;
                    font-weight: 800;
                    color: #111111;
                    margin: 0 0 10px 0;
                    display: inline-block;
                    padding-bottom: 8px;
                    border-bottom: 3px solid #f27a2b;
                }
                .zh-rv-layout {
                    display: flex;
                    align-items: center;
                    gap: 24px;
                }
                /* 左側總評分區 */
                .zh-rv-summary {
                    flex: 0 0 210px;
                    text-align: left;
                    padding: 16px 8px;
                }
                .zh-rv-company {
                    font-size: 16px;
                    font-weight: 800;
                    color: #111827;
                    margin-bottom: 8px;
                }
                .zh-rv-score-row {
                    display: flex;
                    align-items: center;
                    gap: 6px;
                    margin-bottom: 4px;
                }
                .zh-rv-score-num {
                    font-size: 22px;
                    font-weight: 900;
                    color: #f27a2b;
                }
                .zh-rv-star {
                    color: #f59e0b;
                    font-size: 16px;
                    line-height: 1;
                }
                .zh-rv-count {
                    font-size: 13px;
                    color: #6b7280;
                    margin-bottom: 6px;
                }
                .zh-rv-powered {
                    font-size: 12px;
                    color: #6b7280;
                    margin-bottom: 14px;
                }
                .zh-rv-powered span {
                    font-weight: 700;
                }
                .zh-rv-btn {
                    display: inline-flex;
                    align-items: center;
                    gap: 8px;
                    background-color: #1a73e8;
                    color: #ffffff;
                    font-size: 13.5px;
                    font-weight: 700;
                    padding: 9px 16px;
                    border-radius: 99px;
                    text-decoration: none;
                    transition: all 0.2s ease;
                    box-shadow: 0 4px 10px rgba(26, 115, 232, 0.2);
                }
                .zh-rv-btn:hover {
                    background-color: #1557b0;
                    transform: translateY(-1px);
                }
                .zh-rv-btn-icon {
                    background: #ffffff;
                    border-radius: 50%;
                    width: 20px;
                    height: 20px;
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                }
                /* 右側橫向滑動區 */
                .zh-rv-carousel-wrap {
                    position: relative;
                    flex: 1;
                    min-width: 0;
                    display: flex;
                    align-items: center;
                }
                .zh-rv-track {
                    display: flex;
                    gap: 16px;
                    overflow-x: auto;
                    scroll-behavior: smooth;
                    padding: 8px 4px 14px 4px;
                    scrollbar-width: none;
                    -ms-overflow-style: none;
                }
                .zh-rv-track::-webkit-scrollbar {
                    display: none;
                }
                .zh-rv-card {
                    flex: 0 0 265px;
                    background-color: #f8f9fa;
                    border: 1px solid #e5e7eb;
                    border-radius: 14px;
                    padding: 18px;
                    box-sizing: border-box;
                    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.03);
                    display: flex;
                    flex-direction: column;
                }
                .zh-rv-card-top {
                    display: flex;
                    justify-content: space-between;
                    align-items: flex-start;
                    margin-bottom: 10px;
                }
                .zh-rv-user {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                }
                .zh-rv-avatar {
                    width: 38px;
                    height: 38px;
                    border-radius: 50%;
                    color: #ffffff;
                    font-size: 16px;
                    font-weight: 800;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    flex-shrink: 0;
                }
                .zh-rv-name {
                    font-size: 14px;
                    font-weight: 800;
                    color: #1d4ed8;
                }
                .zh-rv-date {
                    font-size: 12px;
                    color: #6b7280;
                }
                .zh-rv-stars {
                    margin-bottom: 8px;
                    letter-spacing: 1px;
                }
                .zh-rv-text {
                    font-size: 13.5px;
                    color: #374151;
                    line-height: 1.6;
                    margin: 0;
                }
                /* 左右箭頭按鈕 */
                .zh-rv-arrow {
                    position: absolute;
                    top: 50%;
                    transform: translateY(-50%);
                    width: 36px;
                    height: 36px;
                    border-radius: 50%;
                    background: #ffffff;
                    border: 1px solid #d1d5db;
                    color: #374151;
                    font-size: 18px;
                    font-weight: bold;
                    cursor: pointer;
                    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    z-index: 2;
                    transition: all 0.15s ease;
                }
                .zh-rv-arrow:hover {
                    background: #111111;
                    color: #ffffff;
                    border-color: #111111;
                }
                .zh-rv-prev { left: -14px; }
                .zh-rv-next { right: -14px; }

                @media (max-width: 768px) {
                    .zh-rv-section {
                        padding: 16px 14px 28px;
                    }
                    .zh-rv-layout {
                        flex-direction: column;
                        align-items: stretch;
                        gap: 16px;
                    }
                    .zh-rv-summary {
                        flex: none;
                        text-align: center;
                        padding: 0 0 12px 0;
                        border-bottom: 1px solid #e5e7eb;
                    }
                    .zh-rv-score-row {
                        justify-content: center;
                    }
                    .zh-rv-card {
                        flex: 0 0 82%;
                    }
                    .zh-rv-arrow {
                        display: none;
                    }
                }
            </style>

            <section class="zh-rv-section">
                <div class="zh-rv-header">
                    <h2 class="zh-rv-title">客戶好評</h2>
                </div>
                <div class="zh-rv-layout">
                    <div class="zh-rv-summary">
                        <div class="zh-rv-company">${REVIEWS_CONFIG.companyName}</div>
                        <div class="zh-rv-score-row">
                            <span class="zh-rv-score-num">${REVIEWS_CONFIG.ratingScore}</span>
                            <span>${starsHtml(5)}</span>
                        </div>
                        <div class="zh-rv-count">${REVIEWS_CONFIG.totalCountText}</div>
                        <div class="zh-rv-powered">
                            powered by 
                            <span style="color:#4285F4">G</span><span style="color:#EA4335">o</span><span style="color:#FBBC05">o</span><span style="color:#4285F4">g</span><span style="color:#34A853">l</span><span style="color:#EA4335">e</span>
                        </div>
                        <a class="zh-rv-btn" href="${REVIEWS_CONFIG.googleReviewUrl}" target="_blank" rel="noopener">
                            <span>留下評論</span>
                            <span class="zh-rv-btn-icon">${googleGIcon}</span>
                        </a>
                    </div>

                    <div class="zh-rv-carousel-wrap">
                        <button type="button" class="zh-rv-arrow zh-rv-prev" aria-label="上一則評論">‹</button>
                        <div class="zh-rv-track">
                            ${cardsHtml}
                        </div>
                        <button type="button" class="zh-rv-arrow zh-rv-next" aria-label="下一則評論">›</button>
                    </div>
                </div>
            </section>
        `;

        // 綁定左右箭頭滑動事件
        const track = this.querySelector(".zh-rv-track");
        const btnPrev = this.querySelector(".zh-rv-prev");
        const btnNext = this.querySelector(".zh-rv-next");

        if (btnPrev && btnNext && track) {
            btnPrev.addEventListener("click", () => {
                track.scrollBy({ left: -285, behavior: "smooth" });
            });
            btnNext.addEventListener("click", () => {
                track.scrollBy({ left: 285, behavior: "smooth" });
            });
        }
    }
}

customElements.define("zh-reviews", ZhReviews);