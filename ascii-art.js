/* ASCII art assets — block letters (ANSI Shadow style) and SL locomotive */

const _PRIYAN = [
  "██████╗ ██████╗ ██╗██╗   ██╗ █████╗ ███╗   ██╗",
  "██╔══██╗██╔══██╗██║╚██╗ ██╔╝██╔══██╗████╗  ██║",
  "██████╔╝██████╔╝██║ ╚████╔╝ ███████║██╔██╗ ██║",
  "██╔═══╝ ██╔══██╗██║  ╚██╔╝  ██╔══██║██║╚██╗██║",
  "██║     ██║  ██║██║   ██║   ██║  ██║██║ ╚████║",
  "╚═╝     ╚═╝  ╚═╝╚═╝   ╚═╝   ╚═╝  ╚═╝╚═╝  ╚═══╝"
];

const _ARORA = [
  " █████╗ ██████╗  ██████╗ ██████╗  █████╗ ",
  "██╔══██╗██╔══██╗██╔═══██╗██╔══██╗██╔══██╗",
  "███████║██████╔╝██║   ██║██████╔╝███████║",
  "██╔══██║██╔══██╗██║   ██║██╔══██╗██╔══██║",
  "██║  ██║██║  ██║╚██████╔╝██║  ██║██║  ██║",
  "╚═╝  ╚═╝╚═╝  ╚═╝ ╚═════╝ ╚═╝  ╚═╝╚═╝  ╚═╝"
];

window.LOGO_LINES = [..._PRIYAN, ..._ARORA];

// "fire" palette (oh-my-logo): red -> orange -> yellow (vertical default)
window.FIRE_PALETTE = ["#ff0000", "#ff4500", "#ff7f00", "#ffa500", "#ffd700", "#ffff00"];
window.PALETTES = {
  fire:   ["#ff0000", "#ff4500", "#ff7f00", "#ffa500", "#ffd700", "#ffff00"],
  sunset: ["#ff5e62", "#ff9966", "#ffb86b", "#ffd28d", "#ffe9b3", "#fff4d6"],
  matrix: ["#003b00", "#008f11", "#00bb1f", "#00ff41", "#39ff14", "#aaffaa"],
  ocean:  ["#0b1d51", "#1a3e8a", "#2a6fdb", "#3aa9ff", "#7ed6ff", "#d6f0ff"],
  nebula: ["#3b0d5b", "#6a1b9a", "#9c27b0", "#e040fb", "#ff77ff", "#ffd9ff"],
  gold:   ["#5b3a00", "#8a5a00", "#c98600", "#f5b400", "#ffd24a", "#fff2a8"],
  mono:   ["#cccccc", "#bdbdbd", "#ababab", "#9a9a9a", "#888888", "#777777"]
};

// SL locomotive ASCII (classic `sl` command, simplified to 7 lines, ~70 wide)
window.SL_FRAME = [
  "      ====        ________                ___________ ",
  "  _D _|  |_______/        \\__I_I_____===__|_________| ",
  "   |(_)---  |   H\\________/ |   |        =|___ ___|   ",
  "   /     |  |   H  |  |     |   |         ||_| |_||   ",
  "  |      |  |   H  |__--------------------| [___] |   ",
  "  | ________|___H__/__|_____/[][]~\\_______|       |   ",
  "  |/ |   |-----------I_____I [][] []  D   |=======|__ "
];

// Wheels frame (alt) — gives the impression of motion when alternated
window.SL_FRAME_ALT = [
  "      ====        ________                ___________ ",
  "  _D _|  |_______/        \\__I_I_____===__|_________| ",
  "   |(_)---  |   H\\________/ |   |        =|___ ___|   ",
  "   /     |  |   H  |  |     |   |         ||_| |_||   ",
  "  |      |  |   H  |__--------------------| [___] |   ",
  "  | ________|___H__/__|_____/[][]~\\_______|       |   ",
  "  |/ |   |-----------I_____I [][] []  D   |=======|__ "
];

window.SL_WHEELS_A = "__/ =| o |=-~~\\  /~~\\  /~~\\  /~~\\ ____Y___________|__";
window.SL_WHEELS_B = " |/-=|___|=    ||    ||    ||    |_____/~\\___/        ";
window.SL_WHEELS_C = "  \\_/      \\O=====O=====O=====O_/      \\_/            ";

// Header banner — printed above the terminal as a command cheat sheet
window.HEADER_BANNER = [
  "# ─────────────────────────────────────────────────────────────────────",
  "#  type `help` to list commands",
  "# ─────────────────────────────────────────────────────────────────────",
  "#   ls            list files in the current directory",
  "#   cd <dir>      change directory  (work / .. / ~)",
  "#   cat <file>    print file to stdout  (try cv.md / contact.md)",
  "#   vim <file>    open file in a basic vim viewer  (:q to quit)",
  "#   pwd           print working directory",
  "#   whoami        print current user",
  "#   clear         clear the screen",
  "#   sl            fun cmd: steam locomotive",
  "#   help          show this list anytime",
  "# ─────────────────────────────────────────────────────────────────────"
];
