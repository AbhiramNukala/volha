---
title: Nix and Wonders
description: A better way to setup distro and dev environment?
pubDate: 2026-12-22
tags:
  - linux
  - nixos
  - development-environment
  - devenv
  - direnv
  - flakes
  - arch
author: Nukala Abhiram
featured: false
readingTime: 10 min read
---
<small>By no means is this a setup guide or something intended to help you improve your configuration. This is simply about a few ways Nix has helped me.</small>

It's been around 3 years since I started using Linux, and guess distro what I started with?

**Manjaro.** Yup, Manjaro -> a pretty messed-up Linux distro, as everyone knows. But hey, what could I do? YouTube and Reddit promoted it like crazy, making it sound like it was _the one Linux distro you'd be using for the next 100 years._

But later on i moved to **EndeavourOS**.

back when i was a newbie **_I still consider my self a newbie_**, I had no idea what rolling-release or stable disros were. All I wanted was to use Linux.

I've broken my system so many times that I've honestly lost count. I never know how to fix it, or where to even start looking for solutions. Every now and then, some random update comes along and breaks something else. Eventually, I just give up, reinstall the entire distro, and pretend nothing ever happened.

The good old "nuke it and start over" approach.

But NixOS completely changed my perspective. It's been almost two years since I switched to NixOS, and I've never looked back. If something breaks, just roll back to the previous generation!

The initial days of switching to NixOS were a bit rough. I barely understood what was going on, and seeing all those generations listed in the GRUB/systemd-boot menu honestly scared the hell out of me. Until then, I'd never seen anything like it!

Honestly, the first few days of setting things up in NixOS can be pretty messy. Nix is not just a package manager or another Linux distribution, it's an entire ecosystem of tools and concepts that you need to understand and get used to.

Nix can be pretty overwhelming for newcomers. There's so much to take in: flakes, development shells, Home Manager, and even writing your system configuration in `configuration.nix` can feel like a lot at first.

When you're coming from a traditional Linux distribution, where installing packages and tweaking configurations is relatively straightforward, the Nix ecosystem can feel like an entirely different world. There's just so much to learn, and figuring out where to even begin can be intimidating.

Oh, and did I mention that I installed the minimal NixOS installation? I literally cried while trying to set everything up!

The worst part? I didn't have another system to look things up on the internet. Every little thing I needed to configure turned into a challenge. I'd have to figure out what I was doing, how to do it, and sometimes even why I was doing it in the first place.

Looking back, I probably made things unnecessarily difficult for myself. But hey, that's part of the experience, right?

I literally had to rely on my phone to look up tutorials and figure out how to set up even the most basic things, like Git and GNOME. It was quite an experience, to say the least.

<small>Eventually, I moved to Hyprland, but that's a whole different story.</small>

### Finding and installing packages

One thing that helped me a lot during those early days was the [NixOS Package Search](https://search.nixos.org/packages). It's basically where you can search for packages available in the Nix ecosystem and find the corresponding package names.

Let's say you want to install Git. You can simply open your `/etc/nixos/configuration.nix` file and add it to your user's package list:

```nix
users.users."your-username" = {
  isNormalUser = true;
  description = "Your username";
  extraGroups = [ "networkmanager" "wheel" ];
  packages = with pkgs; [
    git
  ];
};
```

This installs Git specifically for that user rather than adding it to the system-wide package list.

But what if you want to install packages system-wide? That's just as easy. You can use `environment.systemPackages`:

```nix
# List packages installed in the system profile.
# You can use https://search.nixos.org/ to find more packages (and options).

environment.systemPackages = with pkgs; [
  vim
  wget
];
```

And that's pretty much it! Add the packages you need, save your configuration, and rebuild your system.

It's a slightly different approach compared to what you might be used to on other Linux distributions, but once you get the hang of it, managing packages this way becomes quite convenient.

I'd recommend sticking with the default NixOS setup for the first few days, without jumping into flakes or Home Manager. Take some time to understand how the basic system works before diving into the rest of the Nix ecosystem.

With this approach, we can keep track of the packages we install and the changes we make to our system configuration. Every time we rebuild the system with new packages or configuration changes, NixOS creates a new generation. This makes it incredibly convenient to roll back to a previous working state whenever something breaks.

We can also configure automatic garbage collection to clean up older generations and reclaim disk space. Here's an example of some Nix settings I use:

```nix
{
  ...
}:

{
  nix = {
    settings = {
      auto-optimise-store = true;
      experimental-features = [
        "nix-command"
        "flakes"
      ];
    };
    gc = {
      automatic = true;
      persistent = true;
    };
    extraOptions = ''
      warn-dirty = false
    '';
  };
}
```

This configuration enables automatic store optimisation, experimental features like flakes, and automatic garbage collection. It helps keep the Nix store tidy without having to manually clean things up all the time.

<small>One thing to note: enabling automatic gc doesn't mean that all old generations will be removed. It only collects unreachable store paths, helping clean up unused files and reclaim disk space. You can also configure generation cleanup separately, but be careful with how aggressively you set it, as you don't want to accidentally remove generations you might need for rollbacks.</small>

---

One thing I really like about NixOS is that even if a package isn't available in the Nix repositories, you can still package it yourself!

It's actually much simpler than people make it out to be. Tools like [nix-init](https://github.com/nix-community/nix-init) can help a lot when you're trying to package software that isn't already available in Nixpkgs.
![nix-init demo](https://user-images.githubusercontent.com/40620903/226211877-2d583d09-4fbc-4869-8248-6166edde21cc.gif)

Once you've successfully packaged the software using `nix-init`, you can add the generated `package.nix` file to your NixOS configuration using `pkgs.callPackage`:

```nix
users.users."your-username" = {
  isNormalUser = true;
  description = "Your username";
  extraGroups = [ "networkmanager" "wheel" ];
  packages = with pkgs; [
    git
    (pkgs.callPackage ./package.nix { })
  ];
};
```

And that's it! Once you've added the package to your configuration and rebuilt your system, your newly packaged software should be ready to use.

One thing to note: if you're using flakes, make sure you've enabled the necessary experimental features in your NixOS configuration:

```nix
nix.settings.experimental-features = ["nix-command" "flakes"];
```

---
Another resource that helped me a lot while setting up my NixOS system is [MyNixOS](https://mynixos.com/).

Let's say you're trying to configure something using Home Manager. MyNixOS makes it really easy to search for available options and figure out how to configure the things you need.

For example, if you're trying to set up Hyprland using Home Manager, you can simply search for the relevant options and find the configuration you need without digging through endless documentation.
![my nixos img](https://raw.githubusercontent.com/AbhiramNukala/blogAssets/refs/heads/main/nix%20and%20wonders/mynixos.webp)

this is how my matured Nixos config looks like now:
![nixflakes setup](https://raw.githubusercontent.com/AbhiramNukala/blogAssets/refs/heads/main/nix%20and%20wonders/output.webp)


One thing I really like about NixOS is that you don't have to manually set up and manage systemd services yourself. Whenever possible, it's better to let NixOS handle service configuration and management through its declarative options.

For example, here's how I set up Emacs as a service:

```nix
services.emacs = {
  enable = true;
  package = pkgs.emacs-pgtk;
};
```

That's pretty much it! Instead of manually creating a systemd service file, enabling it, and managing it yourself, you can simply declare what you need in your NixOS configuration and let NixOS take care of the rest.

This isn't just limited to services, you can also use the Nix way to configure programs and environment variables!

Here's a simple example:

```nix
environment.sessionVariables = {
  NIXOS_OZONE_WL = 1;
  ANDROID_HOME = "$HOME/Android/Sdk"; # Change this to "$HOME/.android/Android/sdk" if that's where your SDK is installed.
  ANDROID_SDK_ROOT = "$HOME/Android/Sdk";
  JAVA_HOME = "${pkgs.jdk21}";
};
```

---

### Development environments in Nix

There are several ways to set up development environments in Nix. You can use `nix-shell` with a `shell.nix` file, or use Flakes with `nix develop` to define a development shell containing all the packages and dependencies your project needs.

Personally, I prefer using [devenv](https://devenv.sh). It's one of my favourite tools in the Nix ecosystem for managing development environments. Besides handling project-specific packages and dependencies, it also lets you configure services, environment variables, scripts, and background processes, all in one place.

It's a really convenient way to keep your development environments reproducible and isolated from your system configuration.

devenv also works nicely alongside Home Manager. While Home Manager takes care of managing my user environment and configurations, devenv lets me define isolated, reproducible development environments for individual projects. They complement each other really well.

First, let's install devenv and configure direnv through Home Manager. Here are the options I use:

```nix
programs.direnv = {
  enable = true;
  nix-direnv.enable = true;
  enableZshIntegration = true;
};

home.packages = with pkgs; [
  devenv
];
```

You might be wondering why we need direnv. Well, it helps automatically activate and deactivate development environments whenever you enter or leave a project directory.

Normally, you'd need to add something like `eval "$(devenv hook zsh)"` to your `.zshrc` or configure the appropriate Zsh plugin. However, since we're using Home Manager with direnv, we can let it handle the shell integration for us.

For devenv to work with direnv, create an `.envrc` file in your project directory:

```bash
eval "$(devenv direnvrc)"
use devenv
```

Then run:

```bash
direnv allow
```

That's it! Your development environment will now be activated automatically whenever you enter the project directory.

### Setting up a project with devenv

The actual setup process is pretty straightforward. Let's say we have a project directory like the one shown below.

![Setting up devenv](https://github.com/AbhiramNukala/blogAssets/blob/main/nix%20and%20wonders/default%20devevn.nix.webp?raw=true)

First, let's create a directory and initialize devenv:



```bash
mkdir example
cd example
devenv init
```

This generates the basic files needed for our development environment, including `devenv.nix` and `devenv.yaml`.

Now, let's say we want to use Zig for this particular project. Instead of installing it globally on our system, we can simply enable it in `devenv.nix`:

```nix
{ pkgs, ... }:

{
  languages.zig.enable = true;
}
```

And that's pretty much it! Devenv takes care of making Zig available inside our development environment.

![Adding and building Zig](https://raw.githubusercontent.com/AbhiramNukala/blogAssets/refs/heads/main/nix%20and%20wonders/added%20and%20building%20zip.webp)

We can enter the development environment using:

```bash
devenv shell
```

Once inside, Zig is available without having to install it globally.

![Zig installed and working](https://github.com/AbhiramNukala/blogAssets/blob/main/nix%20and%20wonders/zig%20installed.webp?raw=true)

And that's it! We've successfully set up a project-specific development environment with Zig using just a few lines of Nix configuration.

Pretty convenient, right?

### Final thoughts

Looking back, switching to NixOS was probably one of the best decisions I've made in my Linux journey. It definitely wasn't easy, especially during those initial days, but the more I explored the Nix ecosystem, the more I appreciated what it had to offer.

I'm still learning new things about Nix, and honestly, I don't think that process is going to end anytime soon. There's always something new to discover, something to experiment with, or some configuration to improve.

I'm not saying NixOS is perfect or that everyone should switch to it. It has its own learning curve and quirks, but if you enjoy tinkering with Linux and want more control over your system, I'd definitely recommend giving it a try.

And if you're just getting started, don't feel pressured to learn everything at once. Take your time, experiment, break things, and learn along the way.

Happy Nix-ing!
