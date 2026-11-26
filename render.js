/* Renders the plain-text documents in /content into the page.
   Syntax is described at the top of each content file. */
(function () {
  function esc(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function inline(s) {
    s = esc(s);
    s = s.replace(/==([^=]+)==/g, '<code>$1</code>');
    s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, function (m, t, u) {
      var ext = /^https?:/.test(u) ? ' target="_blank" rel="noopener"' : '';
      return '<a href="' + u + '"' + ext + '>' + t + '</a>';
    });
    return s;
  }
  function cells(line) { return line.replace(/^\||\|$/g, '').split('|').map(function (c) { return c.trim(); }); }
  function render(text) {
    var out = [], para = [], list = [], table = [];
    function flush() {
      if (para.length) { out.push('<p>' + inline(para.join(' ')) + '</p>'); para = []; }
      if (list.length) { out.push('<ul>' + list.map(function (l) { return '<li>' + inline(l) + '</li>'; }).join('') + '</ul>'); list = []; }
      if (table.length) {
        var rows = table.filter(function (r) { return !/^\|?[\s\-|:]+\|?$/.test(r); }).map(cells);
        var h = '<table><tr>' + rows[0].map(function (c) { return '<th>' + inline(c) + '</th>'; }).join('') + '</tr>';
        rows.slice(1).forEach(function (r) { h += '<tr>' + r.map(function (c) { return '<td>' + inline(c) + '</td>'; }).join('') + '</tr>'; });
        out.push(h + '</table>'); table = [];
      }
    }
    text.split('\n').forEach(function (raw) {
      var l = raw.trim();
      if (!l) return flush();
      if (l.indexOf('## ') === 0) { flush(); out.push('<h2>' + inline(l.slice(3)) + '</h2>'); }
      else if (l.indexOf('# ') === 0) { flush(); out.push('<h1>' + inline(l.slice(2)) + '</h1>'); }
      else if (l.indexOf('> ') === 0) { flush(); out.push('<p class="lead">' + inline(l.slice(2)) + '</p>'); }
      else if (l.indexOf('~ ') === 0) { flush(); out.push('<p class="note">' + inline(l.slice(2)) + '</p>'); }
      else if (l.indexOf('- ') === 0) { if (para.length || table.length) flush(); list.push(l.slice(2)); }
      else if (l.charAt(0) === '|') { if (para.length || list.length) flush(); table.push(l); }
      else { if (list.length || table.length) flush(); para.push(l); }
    });
    flush();
    return out.join('\n');
  }
  document.querySelectorAll('[data-content]').forEach(function (el) {
    var t = window[el.getAttribute('data-content')];
    el.innerHTML = t ? render(t) : '<p>Content could not be loaded. Check that the matching text file (privacy-text.js or development-text.js) is in the same folder as this page.</p>';
  });
})();
