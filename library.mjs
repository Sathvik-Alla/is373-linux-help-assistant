import {notes, retrieve} from './retrieval.mjs'
const rows=[
 ['Disk','df','df -h ~/Downloads','How much free space is left?','Is my disk full?',notes[0].explanation,/\bdf\b|free space|space left|available space|disk full/],
 ['Disk','du','du -sh ~/Downloads','How big is Downloads?','How do I measure folder size?',notes[1].explanation,/\bdu\b|folder size|folder usage|big is .*downloads/],
 ['Disk','df','df -i','How many inodes are left?','Check filesystem inode usage','Compare IFree with IUse%. A filesystem can run out of inodes even when it still has bytes free.',/inode/],
 ['Disk','du','du -h --max-depth=1 ~/Downloads','Which subfolders use space?','Break down Downloads by directory','Read each immediate subfolder total and the parent total. The parent includes its children, so avoid adding them together.',/subfolder|break down downloads/],
 ['Files','pwd','pwd','Where am I in the terminal?','Show my current working directory','Read the absolute path of your current directory. Relative paths start here.',/\bpwd\b|where am i|location .*working in|current (working )?(directory|folder|path)/],
 ['Files','ls','ls -la','How do I see hidden files?','List files with permissions','Look for names starting with a dot. The first column shows file type and permissions. The entries . and .. mean this folder and its parent.',/\bls\b|hidden files|list .*files|show .*files/],
 ['Files','stat','stat ~/Downloads','Who owns my Downloads folder?','Check folder permissions','Look at Access for permission bits, Uid for the owner and Gid for the group.',/\bstat\b|owns|owner|folder permissions/],
 ['Text','head','head -n 5 /etc/os-release','Read the first five lines','Preview the start of a file','Read up to five lines from the beginning. Replace the example file with a readable text file.',/\bhead\b|first .*lines|start of a file/],
 ['Text','tail','tail -n 5 /etc/os-release','Read the last five lines','Preview the end of a file','Read up to five lines from the end. Replace the example path with a readable text file.',/\btail\b|last .*lines|end of a file/],
 ['Text','wc','wc -l /etc/os-release','Count lines in a file','How many newlines are there?','The number counts newline characters. A final line without a newline does not add one.',/\bwc\b|count .*lines|newlines|how many lines/],
 ['Text','cat','cat /etc/os-release','Which Ubuntu version is installed?','Display a short text file','Read PRETTY_NAME for the distribution and release. Use cat for short readable text files.',/\bcat\b|ubuntu version|distro|distribution|short text|os version/],
 ['Text','sort','sort /etc/os-release','Sort lines alphabetically','Put text in alphabetical order','Reads lines and prints them in locale order. The example leaves the original file unchanged.',/\bsort\b|alphabetical/],
 ['System','whoami','whoami','Which user am I?','Show my current username','Shows the effective username of this process. It may differ from your login name.',/\bwhoami\b|username|which user|who am i|current user/],
 ['System','id','id','What groups am I in?','Show my UID and GID','Read uid for the user ID, gid for the primary group and groups for memberships.',/\bid\b|\buid\b|\bgid\b|groups/],
 ['System','uname','uname -r','What kernel version am I running?','Show Linux kernel release','This prints the kernel release. For the distribution version, ask about Ubuntu version.',/\buname\b|kernel/],
 ['System','arch','arch','Is my machine x86 or ARM?','Show CPU architecture','Read the machine hardware name. For example, x86_64 indicates 64-bit x86.',/architecture|\barch\b|x86/],
 ['System','date','date -u','What is the UTC time?','Show the date in universal time','Read the system clock displayed in UTC. This example only prints the time.',/\butc\b|universal time|\bdate\b/],
 ['Files','readlink','readlink -f ~/Downloads','Resolve a symbolic link','Show the canonical path','Prints the resolved absolute path. Check that the target exists separately because the final component may be missing.',/readlink|symbolic link|symlink|canonical path/]
]
export const library=rows.map(([group,cmd,command,q,alt,explanation,pattern])=>({
 group,cmd,command,q,alt,explanation,pattern,url:'https://www.gnu.org/software/coreutils/manual/html_node/'+cmd+'-invocation.html'
}))
export function lookup(raw){
 const s=raw.toLowerCase().trim().replace(/\s+/g,' ')
 if(/\b(free (?:some |more |enough |disk |storage )*space (?:by|with|using)|how (?:to|can i|do i|should i) free (?:some |more |disk |storage )*space)\b/.test(s))return []
 if(!s||/\b(delete|wipe|clear|rm|sudo|chmod|chown|erase|password|remove|reclaim|format|install|uninstall|resize|partition|reset|compress|cleanup|account|weather|billing|ram|memory|change|set|edit|kill|download|upload|find|search|clean|truncate|archive|quota|mount|reboot|shutdown)\b|free up|(?:can i|do i|to|please|^) free (?:some |disk )?space|^free space$|[;&|<>]/.test(s))return []
 if(/^(free |.*\bfree (?:some |more |disk )?space (?:by|using|with))/.test(s))return []
 if(/\bdf\b/.test(s)&&/\bdu\b/.test(s))return library.slice(0,2)
 const exact=library.find(n=>[n.q,n.alt,n.command].some(q=>q.toLowerCase()===s))
 if(exact)return [exact]
 const hit=library.slice(2).find(n=>n.pattern.test(s))
 if(hit)return [hit]
 const original=retrieve(s).map(n=>library[notes.indexOf(n)])
 if(original.length)return original
 const disk=library.slice(0,2).find(n=>n.pattern.test(s))
 return disk?[disk]:null
}
