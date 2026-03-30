/**
 * Tiefenblick – AP2 · API & HTTP (Roadmap Schritt 7)
 */

export const AP2_API_MASTERCLASS = {
  'ap-f01': `**REST** (**RE**presentational **S**tate **T**ransfer) nutzt **Ressourcen** mit **URIs**, **HTTP-Methoden** als Verben und oft **JSON** – **zustandslos** auf Protokollebene (Session liegt in Token/Cookie).

**Kein** Gesetz: **Richardson Maturity Model** beschreibt „wie REST“ man ist; **HATEOAS** ist höchste Stufe.

**Abgrenzung:** **RPC**-Style (z. B. POST /doSomething) ist **nicht** streng ressourcenorientiert.`,

  'ap-f02': `**GET** soll **lesen** und **keine** Seiteneffekte haben (**safe**) – mehrfaches GET **ändert** den Server **nicht** (Ideal; Praxis: Logging zählt nicht als „Ressource ändern“).

**Idempotent** zusätzlich: wiederholter Aufruf = **gleicher** Zustand (GET, PUT, DELETE …).

**Caching:** GET darf **gecacht** werden – deshalb **keine** sensiblen Aktionen darüber.`,

  'ap-f03': `**POST** **erzeugt** oft eine neue Ressource (**201** + **Location**) oder **triggert** eine **Aktion** (z. B. Zahlung) – **nicht garantiert idempotent** (doppelter Klick = doppelte Buchung ohne Schutz).

**Schutz:** **Idempotency-Key**, UI-Debounce, serverseitige **Duplikat**-Erkennung.

**PUT** vs POST: PUT oft **bekannte** URI; POST **sammelt** unter Collection-URI.`,

  'ap-f04': `**PUT** ersetzt die **gesamte** Ressource an der URI (**Upsert**-Semantik je nach API) – **idempotent** gedacht: mehrfach gleicher Body = **gleicher** Endzustand.

**Gefahr:** fehlende Felder werden mit PUT manchmal **auf Default** gesetzt – **PATCH** für Teilupdates.

**Prüfung:** PUT **ganz** vs PATCH **teilweise**.`,

  'ap-f05': `**PATCH** wendet eine **Teilaktualisierung** an (**Merge**, JSON Patch, JSON Merge Patch …) – **Implementierung** variiert stark (**RFC 7396**).

**Nicht** überall **idempotent** – abhängig von Patch-Format.

**Klienten** müssen **Dokumentation** lesen, welche Felder **partial** sind.`,

  'ap-f06': `**DELETE** entfernt die Ressource – **idempotent** gedacht: zweites DELETE auf dieselbe URI liefert oft **404** oder **204**, aber **Zustand** „weg“ bleibt.

**Soft Delete** in der DB ändert Semantik – API kann trotzdem **204** liefern.

**Sicherheit:** **Autorisierung** + **CSRF** bei Cookie-Sessions beachten.`,

  'ap-f07': `**200 OK**: generischer **Erfolg** – oft mit **Body** (JSON, HTML …). Bei GET der **Ressourceninhalt**.

**Nicht** verwechseln mit **204** (kein Body nötig) oder **201** (Resource **created**).

**REST:** 200 kann auch **Ergebnis** einer **Aktion** sein, wenn kein eigenes Schema passt.`,

  'ap-f08': `**201 Created**: Ressource wurde **angelegt** – typisch mit **Location**-Header auf die neue URI und oft **Body** mit Repräsentation.

**POST** → 201 ist **Standard** für erfolgreiche Erstellung.

**202 Accepted** = **asynchron** bearbeitet – anderes Konzept.`,

  'ap-f09': `**204 No Content**: Erfolg **ohne** Response-Body – z. B. DELETE erfolgreich oder PUT ohne Rückgabe.

**Header** dürfen trotzdem gesetzt sein (**ETag** …).

**Unterschied 200** mit leerem Body: **204** ist **semantisch** klarer.`,

  'ap-f10': `**400 Bad Request**: **Clientfehler** – **Syntax** (ungültiges JSON), **Validierung**, fehlende Pflichtfelder – **nicht** „nicht gefunden“.

**422 Unprocessable Entity** (Web APIs) verfeinert oft **semantische** Validierung.

**Prüfung:** 4xx = **Client**-Problem, 5xx = **Server**.`,

  'ap-f11': `**401 Unauthorized**: **Authentifizierung** fehlt oder **ungültig** – „**Wer bist du?**“ (**WWW-Authenticate** Header klassisch).

**403 Forbidden** = **identität bekannt**, aber **keine** Erlaubnis.

**Naming** verwirrt: 401 ist eher **„not authenticated“**.`,

  'ap-f12': `**403 Forbidden**: **Authentifiziert**, aber **keine Berechtigung** für die Aktion/Ressource – „**Du darfst nicht**“.

**404** wird manchmal **absichtlich** statt 403 gesetzt (**Information Disclosure** vermeiden).

**Policy** konsistent **dokumentieren**.`,

  'ap-f13': `**404 Not Found**: URI unbekannt oder Ressource **existiert nicht** (oder **versteckt** wie 403).

**Nicht** für **Validierungsfehler** missbrauchen → eher **400**/422.

**API-Design:** **Sub-Ressourcen** klar verschachteln, um 404 **eindeutig** zu machen.`,

  'ap-f14': `**500 Internal Server Error**: **unerwarteter** Serverfehler – Bug, nicht abgefangene Exception – **kein** Detail nach außen in **Production** (nur generische Message + **Correlation-ID**).

**Monitoring** und **Logs** serverseitig.

**502/503** für **Infrastruktur**/Überlast **spezifischer**.`,

  'ap-f15': `**Content-Type** (Request/Response): MIME-Typ des **Bodies** – z. B. **application/json**, **application/xml** – Server wählt **Parser** danach.

**415 Unsupported Media Type**, wenn Server den Typ **nicht** unterstützt.

**charset=utf-8** explizit hilft **Umlaute**.`,

  'ap-f16': `**Authorization**-Header: trägt **Credentials** – **Bearer** **JWT**, **Basic** Base64, manchmal **API-Key**-Schemes.

**Nie** Secrets in **URL** loggen (Referrer, Server-Logs).

**HTTPS** **Pflicht** für Bearer/Basic außerhalb absolut vertrauenswürdiger Netze.`,

  'ap-f17': `**CORS** (**Cross-Origin Resource Sharing**): Browser **blockiert** Antworten fremder Origins, wenn Server **keine** Freigabe sendet (**Access-Control-Allow-Origin** etc.) – **Schutz** vor **evil.com** im Browser des Users.

**Simple requests** vs **Preflight** (**OPTIONS**).

**Server-to-server** ohne Browser = **kein** CORS.`,

  'ap-f18': `**JWT** (**JSON Web Token**): **drei** Base64-Teile (**Header.Payload.Signature**) – **Claims** (sub, exp, iss …), **signiert** (HMAC/RSA) oder verschlüsselt (**JWE**).

**Stateless**: Server muss **nicht** jede Session speichern – **Revocation** schwieriger (**Blocklist**/kurze **TTL**).

**Secret**/Private Key **schützen** – **Algorithm**-Attacken (none, HS confusion) kennen.`,

  'ap-f19': `**OAuth 2.0**: **Delegation** – Nutzer/Resource Owner **erlaubt** Client **Zugriff** auf Ressource beim **Authorization Server** **ohne** Passwort an Client zu geben (**Authorization Code** + **PKCE** für SPAs).

**Scopes** begrenzen **Reichweite**.

**OpenID Connect** baut **Identität** (ID Token) darauf auf.`,

  'ap-f20': `**OpenAPI** (**Swagger**): **YAML/JSON**-Spezifikation für **Pfade**, **Parameter**, **Schemas**, **Security** – **Code-Generierung**, **Docs**, **Contract Testing**.

**Versionierung** der Spec parallel zur API.

**Design-First** vs **Code-First** – beides üblich.`,

  'ap-f21': `**HATEOAS**: Antworten enthalten **Hypermedia-Links** (**_links**, **Link**-Header) mit **rel** – Client **navigiert** statt URLs **hart** zu kodieren.

**Vorteil:** **Evolution** der API; **Nachteil:** mehr **Komplexität** und Tooling.

**Stufe 3** im Richardson-Modell – in der Praxis **nicht** überall.`,

  'ap-f22': `**API-Versionierung**: **URI** (**/v1/**), **Header** (**Accept: application/vnd…+json**), oder **Query** – Ziel: **Breaking Changes** ohne **alte Clients** zu brechen.

**Deprecation**-Header und **Sunset**-Policy kommunizieren **Migrationspfad**.

**Semantic Versioning** oft für **Libraries**, für **öffentliche** APIs **separate** Strategie.`,

  'ap-f23': `**Idempotenz**: mehrfache **gleiche** Operation (Netzwerk-Retry!) führt zum **gleichen** **Endzustand** wie einmal – wichtig für **Zahlungen** und **POST**.

**Idempotency-Key** Header + serverseitiger **Store** für **24h** typisch.

**GET**, **PUT**, **DELETE** sind **theoretisch** idempotent; **POST** standardmäßig **nicht**.`,

  'ap-f24': `**Rate Limiting**: begrenzt **Anfragen** pro **Zeitfenster**/User/IP – **Schutz** vor **Abuse**, **DoS**, **Kostenexplosion** bei Cloud-APIs.

Antworten oft **429** + **Retry-After** + Header wie **X-RateLimit-Remaining**.

**Fairness** zwischen **Free** und **Paid** Tiers.`,

  'ap-f25': `**Webhook**: **Server** des Dienstes macht bei **Ereignis** **HTTP POST** auf **deine** registrierte URL – **Push** statt **Polling**.

**Sicherheit:** **HMAC-Signatur** des Bodys, **HTTPS**, **Replay**-Schutz (**Timestamp**), **Idempotenz** bei Delivery-Retries.

**Outbox-Pattern** für **zuverlässiges** Senden intern.`,

  'ap-m01': `**Safe methods** (RFC 9110): **GET**, **HEAD**, **OPTIONS** – sollen **keine** **Ressourcen-Zustandsänderung** auslösen (außer Nebenwirkungen wie Logging).

**POST**, **PUT**, **PATCH**, **DELETE** sind **nicht** safe.

**DELETE** kann idempotent sein, ist aber **nicht** safe.`,

  'ap-m02': `**302 Found**: **temporäre** **Umleitung** – Client soll für **künftige** Anfragen oft **Original-URL** behalten (Browser: **GET** nach POST … je nach Historie **Vorsicht**).

**307/308** klären **Methode**-Erhalt **expliziter**.

**301** = **permanent** andere URI.`,

  'ap-m03': `**301 Moved Permanently**: **dauerhaft** neue URI – Suchmaschinen und Clients **sollten** **Bookmarks** aktualisieren.

**SEO:** Linkjuice **weiterleiten**.

**302** für **temporär** – nicht vertauschen in Prüfungen.`,

  'ap-m04': `**415 Unsupported Media Type**: Server **versteht** den **Content-Type** des **Request-Bodies** **nicht** oder kann ihn **nicht** parsen – z. B. **application/xml** statt **JSON** erwartet.

**Nicht** „Ressource fehlt“ (**404**).

**Accept**-Header beim **GET** analog für **406** „nicht darstellbar“.`,

  'ap-m05': `**429 Too Many Requests**: **Rate Limit** erreicht – Client soll **verlangsamen**; **Retry-After** (Sekunden oder HTTP-Datum) **beachten**.

**Exponential Backoff** + **Jitter** bei Clients.

**503** mit **Retry-After** für **temporäre** Überlast **alternativ**.`,

  'ap-m06': `**502 Bad Gateway**: **Proxy/Gateway** bekam **ungültige** oder **keine** Antwort vom **Upstream**-Server – Infrastruktur-/Konfigurationsproblem.

**504 Gateway Timeout** = Upstream **zu langsam**.

**401/404** sind **andere** Ebenen.`,

  'ap-m07': `**GraphQL**: **eine** **Abfrage-Sprache**, Client wählt **Felder** und **verschachtelte** Objekte – **weniger** Over-/Underfetch als starrer REST, **komplexere** Server-Last (**N+1**-Gefahr).

**Schema** introspection; **ein** Endpoint typisch.

**REST** bleibt **weit verbreitet** – **Trade-offs**, nicht „besser immer“.`,

  'ap-m08': `**gRPC**: **RPC** über **HTTP/2**, Payload oft **Protobuf** (**stark typisiert**, kompakt) – **Streaming**, **effizient** zwischen **Services**.

**Browser-Support** eingeschränkt (**grpc-web**); REST/JSON **einfacher** für **öffentliche** Web-APIs.

**Nicht** „nur XML“ – eher **binär**.`,

  'ap-m09': `**SOAP**: **XML**-Envelopes, oft **WSDL** für **Contract**, WS-* **Standards** – **Enterprise**/Legacy, **stark typisiert**, **schwergewichtig**.

**REST/JSON** dominiert **moderne** öffentliche APIs.

**Transport** meist HTTP, nicht **UDP**.`,

  'ap-m10': `**API-Key in Query** (**?apikey=**): landet in **Logs**, **Referrer**, **Browser-Historie** – **häufig unsicherer** als **Header**.

**Header** (**X-API-Key** oder Scheme) + **HTTPS** bevorzugen.

**OAuth** löst **Delegation**, ersetzt nicht immer **einfachen** API-Key.`,

  'ap-m11': `**Basic Auth**: **Authorization: Basic** + **Base64**(**user:pass**) – **einfach**, aber bei **HTTP** **klar lesbar**; **nur** mit **TLS**.

Base64 ist **keine** Verschlüsselung – nur **Kodierung**.

**JWT**/**Bearer** ist **anderes** Pattern.`,

  'ap-m12': `**Bearer Token**: Schema **Authorization: Bearer** gefolgt vom **Token-String** – Standard für **OAuth**-Access-Tokens und **JWT**.

**Nicht** Token in **URL** für **Browser**-Flows.

**FTP** ist **irrelevant** hier.`,

  'ap-m13': `**CSRF** bei **Cookie**-Sessions: bösartige Site **triggert** **state-changing** Request mit **mitgeschickten** Cookies – **Schutz**: **SameSite**-Cookies, **CSRF-Token**, **Double Submit Cookie**, **Custom Headers**.

**CORS** allein **stoppt** keine CSRF von **same-site** Subdomains ohne weitere Maßnahmen.

**HTTPS** **Pflicht**, aber **nicht** alleiniger CSRF-Schutz.`,

  'ap-m14': `**CORS Preflight**: Browser sendet **OPTIONS** vor **„nicht-einfachen“** Requests (custom headers, andere Methoden, bestimmte Content-Types) – Server antwortet mit **erlaubten** Origins/Methods/Headers.

**Simple GET** ohne Extras: **kein** Preflight.

**Server** muss **OPTIONS** **korrekt** bedienen.`,

  'ap-m15': `**Accept**-Header: Client **wünscht** **Repräsentation** (**application/json**, **text/html**, q-Werte) – **Content Negotiation**.

Server antwortet mit **beste** passende **Content-Type** oder **406**.

**Nicht** primär **Authentifizierung** – dafür **Authorization**.`,

  'ap-m16': `**ETag**: **Entity Tag** – **Validator** für **Caching**; Client sendet **If-None-Match** → **304 Not Modified** wenn unverändert.

**Strong vs. Weak** ETags.

**Bandwidth** sparen bei großen **GET**-Responses.`,

  'ap-m17': `**Cache-Control: no-store**: Antwort **darf nicht** in **persistenten** Caches (Browser, CDN) **gespeichert** werden – **sensible** Daten (**Bank**, **Gesundheit**).

**no-cache** erzwingt **Revalidation** mit Server, kann aber **speichern**.

**Unterschied** fein – Prüfung: **no-store** = **maximal** restriktiv fürs **Persistieren**.`,

  'ap-m18': `**Idempotency-Key** (Header): Client sendet **eindeutigen** Key pro **logischer** Operation – Server **speichert** Response und liefert **gleiches** Ergebnis bei **Retry** (**Doppelbuchung** vermeiden).

**Stripe** & Co. etabliieren das Muster für **POST**-Zahlungen.

**GraphQL** hat **eigene** Patterns – Key ist **HTTP**-übergreifend nützlich.`,

  'ap-m19': `**Link rel** (**RFC 8288**): **semantische** Beziehung (**next**, **prev**, **self**, **alternate**) – **HATEOAS** und **Pagination**.

**Link**-Header oder **JSON**-**_links**.

**CSS/SQL** – **falsche** Domäne in der Frage.`,

  'ap-m20': `**API Gateway**: **ein** Eingang für viele **Microservices** – **TLS-Terminierung**, **Auth**, **Routing**, **Rate Limit**, **Logging**, manchmal **Transformation**.

**Backend-for-Frontend** (**BFF**) spezialisiert pro Client-Typ.

**Kein** Ersatz für **Datenbank** oder **Switch** auf Layer 2.`,

  'ap-m21': `**Microservices**: viele **kleine**, **unabhängig deploybare** Services mit **eigenen** Daten und **Grenzen** – **Skalierung** und **Team-Autonomie**.

**Monolith**: **eine** Codebasis/Deployment – **einfacher** am Anfang, kann **wachsen** und **schwer** werden.

**„Immer gleich“** – **falsch**; **Distributed** bringt **Ops-Komplexität**.`,

  'ap-m22': `**Backward compatibility**: **alte Clients** funktionieren **weiter** – **additive** Änderungen (neue optionale Felder), **keine** entfernten Pflichtfelder, **Versionierung** bei **Breaking** Changes.

**Deprecation**-Phase einplanen.

**„Brechen immer“** – **schlechte** Praxis für **öffentliche** APIs.`,

  'ap-m23': `**Semantic Versioning** **MAJOR**: **inkompatible** API-/Bibliotheksänderungen – alte Nutzer **müssen** **anpassen**.

**MINOR** = neue **abwärtskompatible** Features; **PATCH** = **Bugfixes**.

**Build-Metadaten** ≠ MAJOR-Bedeutung.`,

  'ap-m24': `**RFC 7807** **Problem Details**: standardisiertes **JSON** (**type**, **title**, **status**, **detail**, **instance**) für **Fehler** – **maschinenlesbar** und **i18n**-freundlicher als reiner Text.

**Nicht** nur **HTML**-Fehlerseite für **APIs**.

Hilft **Clients** mit **einheitlicher** Fehlerbehandlung.`,

  'ap-m25': `**Server-Sent Events** (**SSE**): **einseitiger** **Push** vom Server über **HTTP** – **text/event-stream**, Browser **EventSource** API.

**Einfacher** als WebSockets für **Newsfeeds**, **Live-Updates** (**nur Server→Client**).

**Vollduplex** braucht **WebSocket**/**WebRTC**.`,

  'ap-m26': `**WebSocket**: **bidirektionale**, **persistente** Verbindung nach **Upgrade** von HTTP – **geringe Latenz** für **Chat**, **Spiele**, **Collaboration**.

**HTTP/2** Server Push ist **deprecated**/anders – nicht verwechseln.

**E-Mail/DNS** – **falsche** Schicht.`,

  'ap-m27': `**HEAD** wie **GET**, aber **ohne** Response-**Body** – nur **Metadaten** (**Content-Length**, **ETag**, **Last-Modified**) für **Existenzchecks** und **Caching** ohne Download.

**Pflicht** gleiche Statuscodes wie GET.

**POST**-Semantik – **nicht** für HEAD.`,

  'ap-m28': `**TRACE** (selten): soll **Echo** der Anfrage zurückgeben – **Security Risk** (**XST** mit älteren Browsern) → **fast überall deaktiviert**.

**Nicht** „sicher immer“.

**GraphQL/SOAP** – **andere** Technologien.`,

  'ap-m29': `**Link**-Header: HTTP-Header mit **Liste** von **verknüpften** URIs + **rel** – analog zum **link**-Element in HTML, aber für **beliebige** HTTP-Responses (nicht nur HTML-Seiten).

**Pagination** (rel=next), **Preload**, **Alternates**.

**Nur JSON-Key** – **nicht** der **Standard**-HTTP-Link-Mechanismus.`,

  'ap-m30': `**OpenID Connect** (**OIDC**): **Identitätsschicht** auf **OAuth 2.0** – **ID Token** (**JWT**) mit **User-Claims**, **UserInfo**-Endpoint, **standardisierte** Flows.

**OAuth allein** **delegiert** **Zugriff**, beantwortet **nicht** „**wer** ist der User?“ ohne Erweiterung.

**SAML** ist **XML**-basiertes **SSO** – **anderes** Ökosystem.`,
}
