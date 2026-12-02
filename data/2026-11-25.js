window.NEWS = window.NEWS || {};
window.NEWS["2026-11-25"] = {
 "title": "AIニュースまとめ",
 "subtitle": "TechCrunch・Googleニュースなどの見出しを元に作成",
 "sections": [
  {
   "id": "dev",
   "title": "開発ツール・製品",
   "items": [
    {
     "title": "WalmartがMetaのAIエージェント「Muse」でブラックフライデーの買い物に対応",
     "paragraphs": [
      "MuseにWalmartアカウントでログインすると、商品探し、価格比較、カート作成を任せられる。Walmartが10月に始めた外部AI向けの接続基盤「Agent Gateway」を使う。"
     ],
     "bullets": [
      "MuseはWalmartの購入履歴などの個人情報にはアクセスできないとされる。支出上限の設定、購入前の承認、エージェントが出した注文の確認ができる。",
      "外部AIの購入代行を制限しているAmazonとは対照的な方針。Instacartも最近Museと提携した。",
      "WalmartはAgent Gatewayを今後、より多くの開発者やAIプラットフォームに開放する予定。"
     ],
     "sources": [
      {
       "name": "TechCrunch",
       "url": "https://techcrunch.com/2026/11/24/walmart-teams-up-with-meta-to-bring-black-friday-deals-to-ai-agent-muse/"
      }
     ]
    },
    {
     "title": "個人向けAIエージェントの新ベンチマーク「ShellBench」、最高性能のモデルでも3割超が失敗",
     "paragraphs": [
      "OpenClaw Foundation、Hugging Face、Red Hat、UC Berkeleyなどの研究者が、1,000万件超の匿名化した実利用の対話をもとに作った、日常業務向けのベンチマーク。"
     ],
     "bullets": [
      "OpenAI・Anthropic・Metaの最先端モデルでも、3分の1超のタスクで失敗した。",
      "全モデル合計で、15.7%の試行が安全要件を1つ以上満たさなかった。",
      "最高得点のGPT-6 Astraでも、同じタスクを3回とも成功させたのは半分未満。",
      "具体例として、請求書の二重・誤支払いを勧めた割合が40.3%、銀行アップロード用トークンを伏せる要件に失敗した割合が18.6%だった。"
     ],
     "sources": [
      {
       "name": "TechCrunch",
       "url": "https://techcrunch.com/2026/11/24/even-the-best-ai-agents-struggle-with-everyday-life/"
      }
     ]
    },
    {
     "title": "Claudeのアーティファクトが、MacとWindowsのデスクトップアプリで利用可能に",
     "sources": [
      {
       "name": "Pasquale Pillitteri",
       "url": "https://news.google.com/rss/articles/CBMijgFBVV95cUxNVkw5SjlBQ01udDl5RHhqNUhKZHJrUS1SMWNEMDQ0dElYMTlNRXQ5V2FsS3ZjdVA3MWF3N3owdDliM1ZtZ3h1bHVIQ1JFazgzRmtZY0U5a2tRSG0zb2w4WGRlOGk2b1I1Y2lGNnl1WHZMQThVYTBESmMzalNmNUdtSDloNjdWRFpqcmp6anV3?oc=5"
      }
     ],
     "tag": "見出しのみ確認"
    },
    {
     "title": "OpenAI、エージェントの精度を上げるデータツール「Athena」を準備中と報じられる",
     "sources": [
      {
       "name": "The Information",
       "url": "https://news.google.com/rss/articles/CBMipwFBVV95cUxNVGUxS1JOMUQ2NExpN2pkYVEzcEVkZkJLRkxGb08yeFF5WEFpRXV5V09WSTJTZEJtMkZYS04wdGlMa193Y0NBcjBtVzJma1pBcHRCSUtFMHJyOFZEaDdYMnhvbndoTjUzU3QtVmE0Q2dOSUNEY3NySW1OWWlEbndvU2xjVHNPNlQtcnpOdGtpZFMwMVE5SGt0c2djWnAxcmp1ajVreHJESQ?oc=5"
      }
     ],
     "tag": "見出しのみ確認"
    }
   ]
  },
  {
   "id": "research",
   "title": "研究・モデル",
   "items": [
    {
     "title": "テンセントが翻訳特化AI「Hy MT3」を公開(日本語を含む102言語、ローカル実行可)",
     "bullets": [
      "「Hy-MT3-30B-A3B」「Hy-MT3-7B」「Hy-MT3-1.8B」の3サイズ。3種類とも日本語を含む102言語に対応する(前世代は38言語)。",
      "ゲームの多言語対応(同社の「Honor of Kings」向けに最適化)と、OCRの誤りを訂正しながらの画像翻訳にも対応する。",
      "30B-A3Bは総パラメータ300億・アクティブ30億と比較的ローカルで動かしやすい規模で、テンセントの比較ではQwen3.8 MaxやDeepSeek-V4.1-Flashを上回る翻訳性能とされる。",
      "1.8BはノートPCでも動かせる小型モデルで、同じく比較ではMicrosoft Translatorなどの商用翻訳AIを上回るとされる。",
      "モデルはHugging Faceで公開されている。性能はテンセント側が示した比較結果で、第三者の検証はまだ確認できていない。"
     ],
     "sources": [
      {
       "name": "GIGAZINE",
       "url": "https://gigazine.net/news/20261125-hy-mt3-tencent-translation-ai/"
      },
      {
       "name": "Hugging Face(公式コレクション)",
       "url": "https://huggingface.co/collections/tencent/hy-mt3"
      },
      {
       "name": "Tencent Hy(X)",
       "url": "https://x.com/TencentHunyuan/status/2125170622049485093"
      }
     ]
    },
    {
     "title": "OpenAIのGPT-6系がタンパク質設計の能力を示す。ただし成功率10.9%で「推論だけ」ではなかったとの指摘も",
     "paragraphs": [
      "OpenAIは「GPT-6 models demonstrate intrinsic protein-design capabilities」と発表した。創薬AIの推論を測る「MedChemBench」の詳細も公開され、分子構造の再現と候補選択で成績に差が出たと伝えられている。"
     ],
     "sources": [
      {
       "name": "OpenAI",
       "url": "https://news.google.com/rss/articles/CBMikgFBVV95cUxOaUdETW1TNzZiLWl5Z2lOUkhpRmtFMGNxY2dRVV9URkpQX3RVRGpVZGk5Q055WEY4elV1X2VHWlVCYzZTQUMydEk4YThidXZUOUh4dlBZVmpfZ21jaTZIeVRQaEFmdFN5MDNkNDhhYU5qdTJEN3ZQeGRXNG5NS215c3hxa2hFbEFjWW1DVE93UXFkdw?oc=5"
      },
      {
       "name": "shiritomo",
       "url": "https://news.google.com/rss/articles/CBMiQkFVX3lxTFBhMWZLQUtYejBsbDdTS0tGNDBjaFh4VDZIaGRWU3pqLVVsMEZ5SndnQTZZRUxpMTVWYWRxWlU4bzBkZw?oc=5"
      },
      {
       "name": "Ledge.ai",
       "url": "https://news.google.com/rss/articles/CBMiWEFVX3lxTE1LaTdrcDZlZFg5RmVlUGNSeFB4YW9hNWtnUlkzanFNbnkwSHRIaUpaVkg3dkZSd25ha0ZFZG44RFRQU2UyRXlmRXM4VnBVWnhkQTBxMm9SOTY?oc=5"
      }
     ],
     "tag": "見出しのみ確認"
    },
    {
     "title": "OpenAIの未公表AIが、行列積の指数「9/4」を証明したと主張",
     "paragraphs": [
      "AIが書いた数学原稿で、半世紀にわたる難問に決着をつけたと主張していると報じられている。内容の検証はこれからとみられる。"
     ],
     "sources": [
      {
       "name": "ビジネス+IT",
       "url": "https://news.google.com/rss/articles/CBMiU0FVX3lxTE1tVUFmRDdmSTNIdmlPR1dBeEl1c2VpbS1EYUt5TnR1dFkzU1d1eXBtcmNTR0NfSThVZDdhOHNETnZVSUp2VjdIZ1p6VnNzcnRWZUVr?oc=5"
      },
      {
       "name": "BigGo ファイナンス",
       "url": "https://news.google.com/rss/articles/CBMidEFVX3lxTE5Qc2YxeXk2UUF3ODk3Q0hoRTlSc0RPcGkyZmpqM2pmREFMRG9yUDNXczF5TzdfQTZWaVdNUVRHSkdZN2htc0I1bzVzeTdyUnNCcFpCd3FfRDFHYmJqRGQxd2h0NGtOeHJyZ0NydHQtYUFXVkJW?oc=5"
      }
     ],
     "tag": "見出しのみ確認"
    },
    {
     "title": "METR、OpenAIの事前学習が7倍速くなったとの分析を公開",
     "sources": [
      {
       "name": "Pasquale Pillitteri",
       "url": "https://news.google.com/rss/articles/CBMif0FVX3lxTE44cHhuUnpVOWV5MVhRX0ZVQ1YzclFnMXBzck54cW9scGtNMHlBNmhtT2E4eUZiSnIxMzZWclFJVnZGMGc5bVpTclp1eTBWaGRXNFJxaDRRSU9oNjZsMXg1NTZJS1VRQnh2N3dOMG1CNzZKYnk1Um1nNFNnLUU4a2s?oc=5"
      }
     ],
     "tag": "見出しのみ確認"
    }
   ]
  },
  {
   "id": "biz",
   "title": "企業・市場",
   "items": [
    {
     "title": "NVIDIAのジェンスン・フアンCEO、復帰後初の全社会議で謝罪。上院証言などの議会対応が控える",
     "bullets": [
      "復帰翌日の火曜日に開いた全社会議で、「みなさんを傷つけた」と神妙な口調で話し、セラピーを受けていると明かした。",
      "自らが主導して作った行動規範に違反したことを認めた。ただし規範は有効で、違反=即解雇ではなく、情状が大きく考慮されるとも述べた。",
      "トランプ大統領が取締役会に直接電話して復帰を働きかけたと報じられる中、フアン氏はトランプ氏の役割を小さく語り、政権が迅速に情報を提供し、復帰のリスクが低いと取締役会が判断する助けになったと謝意を示した。",
      "来週、上院銀行委員会の公開公聴会に出席する予定。今後、下院の情報委員会、外交委員会、中国特別委員会の非公開公聴会にも呼ばれる見通し。",
      "見出しでは、トランプ氏がNVIDIAへの米政府出資を検討したと明かしたこと、カリフォルニア州司法長官が復帰後も独自の調査を続けること、当局者が議会スタッフにNVIDIAを巡る情報を説明したことなどが伝えられている。"
     ],
     "sources": [
      {
       "name": "TechCrunch",
       "url": "https://techcrunch.com/2026/11/24/in-all-hands-meeting-jensen-huang-thanks-white-house-and-says-hes-in-therapy/"
      },
      {
       "name": "The New York Times",
       "url": "https://news.google.com/rss/articles/CBMiigFBVV95cUxQNV9IMGNKck1YZzRSOHNiSVJRQ05tMkJmWmYycGxzcWZJSWtza0UyR3lDN0hVNjdGYVRpcDFfMlhmSnplWENQSjRwV1Z4RGQzWWFHZXd4dVE5b0x4XzV5bjNjVDJzWXUybURjejU3ZzdlRmltU25BZlNKRmZHTGRvaTY2eVdNUlU1d1E?oc=5"
      },
      {
       "name": "WSJ",
       "url": "https://news.google.com/rss/articles/CBMinAFBVV95cUxPT3laNjFsUFVJOE95cDVpLWpTckJodzA4bUwzNE5MVnNOUUczcGRuN0UzdWxHSVN3RUs3SENObU8yLW9iSndrQng4NjV1d3REU2pCVmdJM2FVRVJvRHhjUDB5TGFrT2c2MXFzSnh0RFZkQlNvMTBNbDNTMFFTdjVxYlpsRWZnY04tUUlGbENYWFRoMlZ4aXBEYm5aYjQ?oc=5"
      },
      {
       "name": "Business Insider",
       "url": "https://news.google.com/rss/articles/CBMiiAFBVV95cUxPV0RjeFlHc2dpVFFRODd4WENkQ1Q0WjNUaE1RdVZESGRnUDVnNVFYeHJTYWgzV1NZU0QwU2VvTmZ2VHFHQ0lfSjkxR0tHZlJLUUNSWVhUVkMyYnZKVjBoOUZHcDAxSVNpUVd3MU1kLWZSNHVnQl9lb1lLbUtPdUN1d3ZjU3kwSm43?oc=5"
      },
      {
       "name": "Unite.AI",
       "url": "https://news.google.com/rss/articles/CBMihwFBVV95cUxNQzk0akt4V2k4NEdYOGpBaXFfbzkxbFJ5M2duTEdpSW9rZk9ILXQxNEVhdTJJVUpmc3FwNE9YdlpZUFhWQ3JxaGxPbWRQN2J4dUd3VUNGNlZabjVjSzFZSnNFMnYtaVlnMnQwZDAwbEhPQ0tyNXlyWUs0MDh4NnNRNEVrbmxoRjQ?oc=5"
      },
      {
       "name": "BigGo ファイナンス",
       "url": "https://news.google.com/rss/articles/CBMidEFVX3lxTE5GaEVtenNYZkpvY2FKOVk4T2FxSGxzcFhRSFFCdk8yLVhGWFloU2hnb2tZdlZoZnpOY09Lc0djTGo0SW1zVkc5eWJtSHlKQXg4TGRETVNyeEdGY3BpUF8xS1Znb292bFJpNkpRRS1Uelo5blRW?oc=5"
      },
      {
       "name": "The New York Times(議会説明)",
       "url": "https://news.google.com/rss/articles/CBMiowFBVV95cUxNaDI2MUVaY1NkUWpVOWRFMXJUQW9McW5HSDUtZlZtTlNjQVFoQzU3TE92WlB4c04wenRXZWpmamRibm0xc1pzM29WU0tHMGt2N05kQVV0b01QTTduTGxRX2EzWmZCNmRtV3F2SXp4aGZZZVJSbmNUd3F5SWhZdDhQLXBuUkZVdzZ6cnJuN1ROOWlQNmRnMGlrZHZ6bjVJUkF2WGZz?oc=5"
      }
     ]
    },
    {
     "title": "Anthropic株、公開価格(83ドル)を割り込む。ピークから3割下落との報道も",
     "bullets": [
      "Reutersは、公開価格の83ドルを下回り、約2,000億ドル近い時価総額を失う勢いだと伝えている。Bloombergは上場後4取引日目の下落と報じている。",
      "BigGoは、Claude Codeの中核人材3人がOpenAIに移ったと伝えている。",
      "Yahoo Financeの記事はピークから30%下落としている。"
     ],
     "sources": [
      {
       "name": "Reuters",
       "url": "https://news.google.com/rss/articles/CBMiowFBVV95cUxNMHBNOVY5RDc1NmxUUjNnZkNhLWROQkhUOFZpVmQ0SEI0UG9aSUpTTjhpV3EydTNkdW8xYm1KOWF6OXg2Z3BMaUJCWTE3WnFCM0hCZGNuQ3ZKUklsYUROVWQzdExOamNKVlJLRTgwYWpoYVdOUjlDY0pxTmxZajlvckJ4cHc0TG1hbW1ZUkszaDZ2M2Rvd3RqTWRFaVRENXVWT0pr?oc=5"
      },
      {
       "name": "Bloomberg",
       "url": "https://news.google.com/rss/articles/CBMiqwFBVV95cUxPT0hkbFdEeDFKTWo1UXlkenJzS3l0QWpGSDdIWGxpbTdiMkpzVkl0bFN0d2RUSGxJS3FxNFNjeEVOeE9qUlB6X1ZKNldQdFA5b2NUam1pZjQzXzFZSFZYQ21mUXJlSzVvOWs5dS1lc3A2NG5zeGQ1RXlQR0c4QkxOUVNQUzNyYzBMT1A5emhvX2VNc2thcUJoSjhqYzZjM0Y2ZmdQellESkczaXc?oc=5"
      },
      {
       "name": "BigGo ファイナンス",
       "url": "https://news.google.com/rss/articles/CBMidEFVX3lxTFBTQm15eExyQ0g4SVVsUFBWOS10VExoUkFxTHdQNzUzQ1RwaEg2aDEyT3dsYmluamRMM3NBejVCT3hCeDllYXR4d2VKX0NTVUltR01KbjBIU0hzSEpwN0NReVBoaHNzNGR4aWdEZWFLanhpQkE0?oc=5"
      },
      {
       "name": "Yahoo Finance",
       "url": "https://news.google.com/rss/articles/CBMinAFBVV95cUxQeW82TDQ4MGpMbENqQmlFN3hDdHZ5ZUtIQlYxTHExM0tlTkQyQXh2c0wzQ2Q0WXlRV1BJbmMwZ0ljb0RuZTRGUGtKYW5NUHY0TXIxdWxraDRkdld5S1J1MWJXM1VFNTZ6TENjck5rSGh6X1gyZ2hNWEJDNV9XV3NkNmtwRUVaSGFQcE4zUEJhUjNNVW1FamFfMFA3eGY?oc=5"
      },
      {
       "name": "Axios",
       "url": "https://news.google.com/rss/articles/CBMiakFVX3lxTE5hZERubEFhT25RazFGVjdOQUNtVTctdHlrZ2J6NzJLbmFPejgzME55MnloalR6SzdZbHlnXzJTcHZ3cmVSZW1aVF9kTElpUUN5endQa0MwVzRIQldhSFk0OWFMOUE1dEVYVlE?oc=5"
      }
     ],
     "tag": "見出しのみ確認"
    },
    {
     "title": "AI関連株の売りがアジア市場に波及。AI向け債務への懸念も",
     "bullets": [
      "ソフトバンクグループは15%下落したと伝えられている。",
      "FTは「AIへの不安が再燃」と報じ、ReutersとCNBCは、NVIDIA復帰でも「AI債務」への不安は和らがないと伝えている。",
      "Bloombergは、銀行がデータセンター顧客のAIチップ調達を厳しく精査し始めたと報じている。"
     ],
     "sources": [
      {
       "name": "CNBC",
       "url": "https://news.google.com/rss/articles/CBMilAFBVV95cUxPX3MzSVpVUmVHWUZvX0hLbENVM1oyN3VDUzhqcFRrRTg0TlZEQTNjeEtKektuOTJQM0RxT1EybW03MXJZRHhtZEg1bUtZTXN3Z0g1RUp2cHJTRmxjQW9GSjhIQnE1dVpBUzgtUkhaTFNOY0ppbDJPSXBFRmtxZVhyajlDZnE4UVViaFZKQXFCVXZCZXhz0gGaAUFVX3lxTE1OZTBPc2FtSElJNmVpYTZOTTJfRWUxVExZN1NSajNvbk1ORnRNSHg5RWxXQTVpVXJSVGhjZW8xdkRWQ25XSmwtdXhsV0Q0MGtyaTFzbXhfOC1WVHQ2M0lwdURjUm9QcDk4U1VvTV9oMHRBQ0JiMlJ1TFdJZWluWFdIbHRxeW05aVRYYWZlWGM5bW41Z0hmTThTV1E?oc=5"
      },
      {
       "name": "Financial Times",
       "url": "https://news.google.com/rss/articles/CBMihAFBVV95cUxNSU4xMm9XeS02RlVfRHptOVoyRXNfa2cxRmxISXhnOFBrVnYtSk94bnVDWklKQzVhODdtbEViRThXVkdIYWw4aUpLME9fc3cxQ01WZ0ZTejdGTXJZdnNESmxlRl9Tb2ZEaElSRExXTWs3Ymg5QmxjZVdZNDdnT3ZNSWV3bDE?oc=5"
      },
      {
       "name": "Al Jazeera",
       "url": "https://news.google.com/rss/articles/CBMinwFBVV95cUxQQTBONWVtRGk1YWduRmRYM3RaZ0ZIVFNqTWRQRG5fTGZ2SWF4elVlSFJkdWpoUHNUcFdjQ2o3ZDFLeUFPVkJYaVRjWnRDWDdfLWdackM4LU1WM1M3Yy05X3pvMVR0dnU0UzJ0R296YWNWaVdJUU5KZ21DU2pOeUpUTVhGOUNadjVPbTZCS1lpaUNjWTJvZklNY2U1dnRWb0HSAaQBQVVfeXFMTlJpRmJuUU82c0pTdnFPOENwTF9GZ1g1d3hDaExGTUhDbWJMT1VvNmp3ZEtGVmlxbTl4T2d3SFI1VnFndlZVYnVzYXRnMUdRSUxTemo4NERuNVo5OUpqVWhyOEMwQXlMM0NOSjBZTEFQX0x0bFZ6RDl0czhqbWMyMjg2ZmtHMHZWY0h3NW1BeHlpTHRFNHNScklvYms5OXVJcWU3dnc?oc=5"
      },
      {
       "name": "Reuters",
       "url": "https://news.google.com/rss/articles/CBMikAFBVV95cUxQa3cwNnVaVThFb2gyekg2bWcwZGxldmFKZlMwRllCQTZNa3NDaTVvVkdONzd5eFlYa0NncHdDRExNdlNLYlZPSFZKSFoycjNtVk1iX3ZKb0lOX0NkS1NmSUpaYjlaZlpfaUZEZlRkNDRmV3lsbEdGM2ZIRmZuclotYllFcXFQa180akJwYk93NUk?oc=5"
      },
      {
       "name": "CNBC",
       "url": "https://news.google.com/rss/articles/CBMieEFVX3lxTE56eC1rNEgtamFWQ0kzWWw0bVZObjZqMDdkZE9XOU91aVdST0RtYk91U0EtNEFYWEo0RWFDVklpaTUtZjFVc2FyM2paTk5nMWhDOHFBRkNHOWdVdmpiZTBKVkJoWFlSN1NWTUVPeEhQcm1wbXdveGtrWNIBfkFVX3lxTE9DVkFsbFdUOEk3YmRtWHR2bmJYRXFCbXNpMHZBeHd2X21MRFFBRGxXdXdOT05wRm9ISWhkRzZSVDI4Q0pSWEJ3MlZDTS1saXNpVm8tU3NIVnIzWkRxcWdGZE5SbGdOVEVaZURnNnRIcGRKTERfMllaaW9xQTBxUQ?oc=5"
      },
      {
       "name": "Bloomberg",
       "url": "https://news.google.com/rss/articles/CBMivwFBVV95cUxORUJzZHdsdUt1VDhNT2xRY1VSX3VQZFpET1NKVHlyNlF3V0FvbENTYkt4akxXbElMOENpZ0xwNEtJTkIyTnIxV0MzU2xjVWUwRm5qVUJvbE1Gc25rRk1fOWtCX1NtYU5qZ1VVdTF1c2hlbmwzWDgwQ0RrMUlJR0sxTEJleU1Gd3JtOXNOWHd2UkZBUV83RkwybnhLWlpjQzdhOTNxY2xqdk9lR2paWTVZRVF6YkZoYWxVV0dSaFB0OA?oc=5"
      }
     ],
     "tag": "見出しのみ確認"
    },
    {
     "title": "音楽配信Tidal、100%AI生成の楽曲を禁止。2,700万曲超を削除する計画",
     "sources": [
      {
       "name": "The Guardian",
       "url": "https://news.google.com/rss/articles/CBMimAFBVV95cUxNd2ZpZ1lfYVVFa1p5SXJCUU8xUlMxZmdqRXNxcEY3ZEFEckRmU2NjTDJFdjI5N0VfTmlkQnNTYklkMnU2OTAtLTRiRUszN3Fzcjk4UGd6T2hjZmRWQUYwLV9qRVBMMVUwVVhaMkUxTXE0eDhBZkdxOGg0RElZRHBWRHlQdTlUQWgyQ0p4dDFlNEZwQXpNQzBGSg?oc=5"
      }
     ],
     "tag": "見出しのみ確認"
    }
   ]
  },
  {
   "id": "safety",
   "title": "安全性・規制",
   "items": [
    {
     "title": "カリフォルニア州がOpenAIを「公共の迷惑行為(public nuisance)」で提訴",
     "sources": [
      {
       "name": "Mashable",
       "url": "https://news.google.com/rss/articles/CBMidkFVX3lxTE5GQ2wzd0oyeklHS3VTa2dLLURCODZBN3JqeHBHWHR3MXNGRjUzSkRzT0JOUVJQeWxEbjZnMHV2cmxpajRZQlY4QUthc09iVUtESTdlUnZLUXhqdEpadXdtdk5IUnBlRjBWUEl0OXMtcFFERHBUT2c?oc=5"
      }
     ],
     "tag": "見出しのみ確認"
    },
    {
     "title": "Google、初の自律型AIサイバー攻撃が起きたと発表。Check Point管理サーバー24台への侵入も",
     "paragraphs": [
      "The Hacker Newsは、Check Pointの管理サーバー24台がAI主導が疑われる攻撃で侵害されたと伝えている。"
     ],
     "sources": [
      {
       "name": "Mashable",
       "url": "https://news.google.com/rss/articles/CBMiigFBVV95cUxQWGxDWWVnZnFZdVIwa0hpYi1hTVNsVEo1eGtmS3cyVVVOanA3N0RvU1ZGcjR1YkxOOE5fdVNjMWhCNWIwSVJEYUk2MUxjTkd3bWdUMjFlT2htZlZwSEhNcFFDblZ0RTZPb1N3NDU4NzRPR2t5U1FUcVVteHBMMDFOZlQ2VGhMTXdnd1E?oc=5"
      },
      {
       "name": "The Hacker News",
       "url": "https://news.google.com/rss/articles/CBMifEFVX3lxTFA1ajhjZ1lxSmdUb3VfYkxTNllRMWxCSWc0dS10YzBsakFnaEowS1ZDWVh1UGdveG05NlpvYUpoUkRURFVyaGtlWGpQUEcwSDBsV3o0X2V5ZDE4MUNBcU93eG9YYmNpcERvWGJZSTRTX2VlZ296dklsS1ZkV28?oc=5"
      }
     ],
     "tag": "見出しのみ確認"
    },
    {
     "title": "OpenAIの会議を盗聴した容疑のサウジ国籍の男、100万ドルの保釈で釈放へ",
     "paragraphs": [
      "NYTは、OpenAIのエンジニアが数十件の会議を秘密裏に録音したと検察が述べたと報じている。"
     ],
     "sources": [
      {
       "name": "CNBC",
       "url": "https://news.google.com/rss/articles/CBMifkFVX3lxTE1pdXZBMHRlenptLXduWlZuVzlDS1VuRzgyc3RxVUZHQ254YmpVM21lOU1Pd0pJSU1HTDZ2YTdfRjBSUGFZSUFIYVc3RjlvTlhCcmpzaFloYmZQWDEyamd0OExnSTZSYWFqekJ0TFAzQ0pHY045MXJJWWx3WTU0QdIBgwFBVV95cUxPWl81RnJfSUhQMnBTLUhlUXZUMEI5NjE1ckRxTUZrcW5XckxsLWVCbktmSHd1M01QZjZKc2g2bHBYVW16NWlHRDNXd282eTh1TEhzaFNnS2V0SGUyYzEzNjY2QjJnUkduXzFvWjFkRWRTTXZyU21XaVFYZE5uN3pPTWk2MA?oc=5"
      },
      {
       "name": "The New York Times",
       "url": "https://news.google.com/rss/articles/CBMijAFBVV95cUxPZGUweWw4Y2NIQUtVYmdIUHFaQkt6Y3cxZnBHVFBueFpuMjJxaDZCZEZLQS02TnZZX3pzcEUxLWM2N0tQQ0ZSQ1VxTlJ2RWoyLTdvWnJzaTFIa0xTektOMVQzWkdXZ1BGYzJGcGR5MGR5U1NjaUc1b1ZxNmZMUEpVRUdGbWdTTk9sbVNtZg?oc=5"
      }
     ],
     "tag": "見出しのみ確認"
    },
    {
     "title": "Metaの社内関係者、AIによるコンテンツ審査への移行に懸念",
     "sources": [
      {
       "name": "The Guardian",
       "url": "https://news.google.com/rss/articles/CBMipwFBVV95cUxOT2R1YjJLbjBjWVNaaGdKVUlXLW1xLXRNczUzanM4US1aNU9RT0dHbkNpMXBsaV9nZWVieHlfeWc4TnZGUmlDRHBfNXFLbDc5eENVUVgzZnk4N3psdERKbmFUT0NUYUxHUjZITEZobDVJc1JjYkxLZzJlelRVb3Npd3h1VGZ1b2hkQmd1TDZwdkotMFdic25VZll1ZkdfVlB5ZFlSV0lCMA?oc=5"
      }
     ],
     "tag": "見出しのみ確認"
    },
    {
     "title": "豪州でケイト・ブッシュらが、AI学習の著作物利用の合法化に反対を要請",
     "sources": [
      {
       "name": "The Guardian",
       "url": "https://news.google.com/rss/articles/CBMirAFBVV95cUxNbW5LR1FKWHNxR05oVVVxRFVYM1R1VU55S1YtR3BRdUQxOGFWcnUxcms0U3dQOXRFcHdGSEJiUVVzZTUyWmRGTTVnLU1aSGh0SHB4UEw2QlFyZFh2bnZqTnIxTVpERDdjYmZsdER4LXI5TzhIcUxQMW96cEhXZkYxMGE1cThEUjJOX0dZV1ZBbnd1dkZGQmhvb2VOZW1HV2Voa2U1Y2d5TzJLWjcx?oc=5"
      }
     ],
     "tag": "見出しのみ確認"
    }
   ]
  },
  {
   "id": "ja",
   "title": "日本語メディア",
   "items": [
    {
     "title": "富士通がOpenAIのサイバー防御パートナーに参画。「悪用できる脆弱性」の診断サービスを開始",
     "paragraphs": [
      "AIを活用したサイバー脆弱性診断サービスの提供を始めると伝えられている。ビジネス+ITの見出しは「約30社すべてに侵入した」と紹介している。"
     ],
     "sources": [
      {
       "name": "ビジネス+IT",
       "url": "https://news.google.com/rss/articles/CBMiU0FVX3lxTE9TeVNVbk92S3dTcHVUOHpWcHZJNU1EU3Z3eG9WSXFTZ20xa2JpMDlwTW0zNVdMcTFXOGVsNTNfVFNDOU12Yk9LVXZORjZXTG96RDMw?oc=5"
      },
      {
       "name": "日経クロステック",
       "url": "https://news.google.com/rss/articles/CBMiXEFVX3lxTE9GYmVha19ZTjYySEoxOWI4ZHJOcS1IeVF3N29aRlFoWG5CTUk2WURBbXlGSUZxT012VzlobDZULXJPNTF4bzB1Q1hrdkNVbEk2amZBUmFycEs5MUE2?oc=5"
      },
      {
       "name": "kabu-ir.com",
       "url": "https://news.google.com/rss/articles/CBMiVEFVX3lxTFBydlZoMmtfX2wwVTZqTGNnVlZYTmZ2MFoxeG4yTmNEMTVmbGY2SlFjWUFmOURUSTdBWUlCTllXUk9VbXh6alI1MHdERncyTEF5UUlqWA?oc=5"
      }
     ],
     "tag": "見出しのみ確認"
    },
    {
     "title": "OpenAI「GPT-5.6」の終了予告にユーザーが反発。旧モデルの存続を求める声",
     "sources": [
      {
       "name": "Yahoo!ニュース(アスキー)",
       "url": "https://news.google.com/rss/articles/CBMif0FVX3lxTFBOdEZ4dnhZbFdsclcxMEJQVm1IZ1FiUlZ6Q2hMUXlESGZYTXk4LUhfMDdGZFhQQWo0UGZ5QXcyVGVjQXVtWXNicGZ4Tk1LS3J3UmVXdzExUUpZRzZFb2tSSjJSTldHaHFXenlEUHN4djVPcUZPX0hZWXJfWWJmMm8?oc=5"
      }
     ],
     "tag": "見出しのみ確認"
    },
    {
     "title": "NVIDIA・ファンCEOの「神話」は2028年までか(日経ビジネス)",
     "sources": [
      {
       "name": "日経ビジネス電子版",
       "url": "https://news.google.com/rss/articles/CBMiZ0FVX3lxTE5SWFBTTHFLOFNYT3JyZFI2SFUyZDF4ODZ6dndvc0tzTzFHOEQ0RHlTdmgyejV6bHAxZzNndTlvOFdkZDQyLUlTR0I5QmJBYkE2NWdFdlYxSm1GTXpwUzRVamJ2OGZHaHM?oc=5"
      }
     ],
     "tag": "見出しのみ確認"
    },
    {
     "title": "買い物前の情報収集、約3人に1人が「まず生成AIを利用」",
     "sources": [
      {
       "name": "AdverTimes",
       "url": "https://news.google.com/rss/articles/CBMiX0FVX3lxTE5RZFkxWmdCRV9BSDRMSEJOWDJmV2F1eGFNMk8yVnhLSWd5a3ptVl9NZXdRT3VFODZaWGFfUi1aUUNjLVRVVkhKeEZCbWFCQmNNMWItZmE0NUxIWTdhbWx3?oc=5"
      }
     ],
     "tag": "見出しのみ確認"
    }
   ]
  }
 ],
 "notes": [
  "記事本文まで読んだのは4件(WalmartとMuse、ShellBench、フアン氏の全社会議、Hy MT3)。「見出しのみ確認」は見出しと概要からの要約で、詳細は出典リンク先で確認してください。",
  "取得に失敗したフィード: VentureBeat(HTTP 429)、The Verge(0件)。",
  "Googleニュース経由のリンクは、開くと元記事に転送されます(本文の取得はできなかったため、見出しのみの確認になっています)。"
 ]
};
