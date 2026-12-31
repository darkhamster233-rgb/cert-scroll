# How the voice reads the words on screen. One list for every lesson, so terms always sound the same.
import re
M=[('802.11','eight oh two eleven '),('169.254','one sixty-nine dot two fifty-four'),('3389','thirty-three eighty-nine'),('389','three eighty-nine'),('445','four forty-five'),('443','four forty-three'),('143','one forty-three'),('110','one ten'),('Wi-Fi 6E','Wi-Fi six E'),('diskpart','disk part'),('SATA','say-tuh'),('NVMe','N V M E'),('SCADA','skay-duh'),('GHz','gigahertz'),('Mbps','megabits per second'),('chkdsk','check disk'),('ipconfig','I P config'),('nslookup','N S lookup'),('gpupdate','G P update'),('netstat','net stat'),('sfc /scannow','S F C scan now'),('sfc','S F C'),('RAID 10','RAID ten')]
A='DHCP DNS RFID NFC SSH FTP SMTP HTTP HTTPS IMAP LDAP RDP SMB AAA VPN IP SSD RPM ONT DSL'.split()
# short names that are said as a word
B={'SIM':'sim','PIN':'pin','RAM':'ram','SODIMM':'so dimm','eSIM':'e sim','MicroUSB':'micro U S B','MiniUSB':'mini U S B','BYOD':'B Y O D','MDM':'M D M','GPS':'G P S','NFC':'N F C','3G':'three G','4G':'four G','5G':'five G','PoE':'P O E','VLANs':'V lans','VLAN':'V lan','WLAN':'W lan','LAN':'lan','MAN':'man','WAN':'wan','WISP':'wisp'}
def say(x):
    for a,b in M:x=x.replace(a,b)
    x=re.sub(r'\bPOP3\b','pop three',x);x=re.sub(r'(\d)\.(\d)',r'\1 point \2',x)
    for a,b in B.items():x=re.sub(r'\b'+a+r'\b',b,x)
    for a in A:x=re.sub(r'\b'+a+r'\b',' '.join(a),x)
    return x.replace('’',"'")
