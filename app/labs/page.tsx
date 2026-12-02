import Link from "next/link";

export default function Labs() {
  return (
    <div id="wd-labs">
      <h1>Labs</h1>
      <h2>Adilnur Istekov</h2>
      <a href="https://github.com/adilnurgg/webdev-client" >https://github.com/adilnurgg/webdev-client</a>
      <br />
      <a id="wd-server-github-link" href="https://github.com/adilnurgg/webdev-server">https://github.com/adilnurgg/webdev-server</a>
      <br />
      <a id="wd-server-root-link" href="https://webdev-server-1-169v.onrender.com/">https://webdev-server-1-169v.onrender.com/</a>
      <ul>
        <li>
          <Link href="/labs/lab1">Lab 1: HTML Examples</Link>
        </li>
        <li>
          <Link href="/labs/lab2">Lab 2: CSS Basics</Link>
        </li>
        <li>
          <Link href="/labs/lab3">Lab 3: JavaScript Fundamentals</Link>
        </li>
        <li>
          <Link href="/labs/lab4" id="wd-lab4-link">Lab 4: Client state</Link>
        </li>
        <li>
          <Link href="/labs/lab5">Lab 5: Node.js</Link>
        </li>
        <li>
          <Link href="/labs/lab6">Lab 6: MongoDB</Link>
        </li>
      </ul>
    </div>
  );
}