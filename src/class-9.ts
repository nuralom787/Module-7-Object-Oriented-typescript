// ! OOP : Abstraction the 3rd pillar of OOP.

// firstly we just got an idea. but undastrand the whole things in after.

// ? 2 way to use Abstraction

// * 1. interface
// * 2. abstract class


// With Interface.

// interface MediaPlayer {
//     play(): void;
//     pause(): void;
//     stop(): void;
// };


// // Implementation.
// class MusicPlayer implements MediaPlayer {
//     play(): void {
//         console.log('playing Music.......');
//     }

//     pause(): void {
//         console.log('Music Pause.......');
//     }

//     stop(): void {
//         console.log('Music Stop...');
//     }
// };


// const myPlayer = new MusicPlayer();

// myPlayer.play();


// With Abstract.

// !idea
abstract class MediaPlayer {
    abstract play(): void;
    abstract pause(): void;
    abstract stop(): void;
};

// implementations
class MusicPlayer extends MediaPlayer {
    play(): void {
        console.log("Playing Music with abstract....");
    }
    pause(): void {
        console.log('Music pause with abstract...');
    }
    stop(): void {
        console.log("Music Stop with abstract....");
    }
};

const nurPlayer1 = new MusicPlayer();

nurPlayer1.play()














