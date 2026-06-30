class HomeController < ApplicationController
  def welcome
    render inertia: { email: "placeholder@example.com" }
  end
end
