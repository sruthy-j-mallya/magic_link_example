# frozen_string_literal: true

class Users::SessionsController < Devise::Passwordless::SessionsController
  def new
    render inertia: {}
  end

  def create
    user = User.find_or_initialize_by(email: params[:user][:email])
    if user.new_record?
      user.save
      user.send_magic_link
      flash[:notice] = "We've sent you a magic link to complete your registration. Please check your email."
      redirect_to after_magic_link_sent_path_for(user)
    else
      super
    end
  end
end
